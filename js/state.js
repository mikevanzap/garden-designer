// Centralized state manager with Undo/Redo and localStorage auto-save
window.GD_State = (function () {
  const STORAGE_KEY = 'garden_designer_project_v1';
  const MAX_HISTORY = 60;

  let nextId = 1;
  function uid(prefix) {
    return `${prefix}_${Date.now().toString(36)}_${(nextId++).toString(36)}`;
  }

  function createDefaultProject() {
    return {
      version: 1,
      gridW: 30, // A4 landscape 1:100 (~29.7 x 21 cm) -> 30 x 21 m
      gridH: 21,
      rects: [],   // { id, presetId, x, y, w, h, rotation, label, locked }
      lines: [],   // { id, presetId, points: [{x,y},...], closed, label, locked }
      items: [],   // { id, catalogId, x, y, w, h, rotation, label, keepRatio, locked }
      labels: []   // { id, x, y, text, fontSize, locked }
    };
  }

  const state = {
    lang: 'cs',
    tool: 'select',          // select | line | rect | text | pan
    linePreset: 'houseWall',
    rectPreset: 'house',
    snap: 0.5,               // meters (0 = free)
    keepInBounds: true,
    colored: true,           // true = soft colored plan, false = B&W architectural sketch
    legendPos: 'br',         // br | tr | bl | tl | off
    selected: null,          // { kind: 'item'|'rect'|'line'|'label', id }
    project: createDefaultProject(),
    history: [],
    future: []
  };

  const listeners = new Set();

  function cloneProject(proj) {
    return JSON.parse(JSON.stringify(proj));
  }

  function saveToStorage() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        lang: state.lang,
        colored: state.colored,
        snap: state.snap,
        keepInBounds: state.keepInBounds,
        legendPos: state.legendPos,
        project: state.project
      }));
    } catch (err) {
      // Ignore quota / privacy mode storage errors
    }
  }

  function loadFromStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && parsed.project) {
        state.project = Object.assign(createDefaultProject(), parsed.project);
        if (parsed.lang === 'cs' || parsed.lang === 'en') state.lang = parsed.lang;
        if (typeof parsed.colored === 'boolean') state.colored = parsed.colored;
        if (typeof parsed.snap === 'number') state.snap = parsed.snap;
        if (typeof parsed.keepInBounds === 'boolean') state.keepInBounds = parsed.keepInBounds;
        if (['br', 'tr', 'bl', 'tl', 'off'].includes(parsed.legendPos)) state.legendPos = parsed.legendPos;
      }
    } catch (err) {
      // Ignore corrupted local storage
    }
  }

  function emit(reason) {
    listeners.forEach(fn => fn(state, reason));
  }

  function commit(mutatorFn, reason = 'edit') {
    state.history.push(cloneProject(state.project));
    if (state.history.length > MAX_HISTORY) state.history.shift();
    state.future = [];
    mutatorFn(state.project);
    saveToStorage();
    emit(reason);
  }

  // Live drag update without pushing to undo stack on every pixel move
  function updateLive(mutatorFn, reason = 'live') {
    mutatorFn(state.project);
    emit(reason);
  }

  function pushSnapshot(snapshotProject) {
    state.history.push(cloneProject(snapshotProject));
    if (state.history.length > MAX_HISTORY) state.history.shift();
    state.future = [];
    saveToStorage();
    emit('history');
  }

  function undo() {
    if (state.history.length === 0) return;
    state.future.push(cloneProject(state.project));
    state.project = state.history.pop();
    validateSelection();
    saveToStorage();
    emit('undo');
  }

  function redo() {
    if (state.future.length === 0) return;
    state.history.push(cloneProject(state.project));
    state.project = state.future.pop();
    validateSelection();
    saveToStorage();
    emit('redo');
  }

  function getCollection(kind) {
    if (kind === 'item') return state.project.items;
    if (kind === 'rect') return state.project.rects;
    if (kind === 'line') return state.project.lines;
    if (kind === 'label') return state.project.labels;
    return null;
  }

  function getSelectedEntity() {
    if (!state.selected) return null;
    const col = getCollection(state.selected.kind);
    if (!col) return null;
    return col.find(e => e.id === state.selected.id) || null;
  }

  function validateSelection() {
    if (!getSelectedEntity()) state.selected = null;
  }

  function setSelection(sel) {
    state.selected = sel;
    emit('selection');
  }

  function setTool(tool) {
    state.tool = tool;
    emit('tool');
  }

  function setOption(key, value) {
    state[key] = value;
    saveToStorage();
    emit('option');
  }

  function clearProject() {
    const w = state.project.gridW;
    const h = state.project.gridH;
    commit(proj => {
      proj.rects = [];
      proj.lines = [];
      proj.items = [];
      proj.labels = [];
      proj.gridW = w;
      proj.gridH = h;
    }, 'clear');
    state.selected = null;
    emit('selection');
  }

  function importProject(data) {
    if (!data || typeof data !== 'object') throw new Error('Invalid project');
    if (Array.isArray(data.customElements) && data.customElements.length > 0 && window.GD_CustomCatalog) {
      try { window.GD_CustomCatalog.importPack(data.customElements); } catch (_) { /* ignore */ }
    }
    const merged = Object.assign(createDefaultProject(), {
      gridW: Math.max(6, Math.min(100, Number(data.gridW) || 30)),
      gridH: Math.max(6, Math.min(100, Number(data.gridH) || 21)),
      rects: Array.isArray(data.rects) ? data.rects : [],
      lines: Array.isArray(data.lines) ? data.lines : [],
      items: Array.isArray(data.items) ? data.items : [],
      labels: Array.isArray(data.labels) ? data.labels : []
    });
    commit(() => {
      state.project = merged;
    }, 'import');
    state.selected = null;
    emit('import');
  }

  function t(key) {
    const dict = window.GD_I18N[state.lang] || window.GD_I18N.cs;
    return dict[key] !== undefined ? dict[key] : key;
  }

  function subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  }

  function totalCount() {
    const p = state.project;
    return p.items.length + p.rects.length + p.lines.length + p.labels.length;
  }

  loadFromStorage();

  return {
    state,
    uid,
    t,
    subscribe,
    commit,
    updateLive,
    pushSnapshot,
    cloneProject,
    undo,
    redo,
    getCollection,
    getSelectedEntity,
    setSelection,
    setTool,
    setOption,
    clearProject,
    importProject,
    totalCount
  };
})();
