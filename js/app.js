// Main Application Controller — Sidebar Catalog, Inspector, Toolbar, Shortcuts, Save/Load
(function () {
  const S = window.GD_State;
  const C = window.GD_Canvas;

  let toastTimer = null;
  const COLLAPSED_CATS_KEY = 'garden_designer_collapsed_cats_v1';
  const collapsedCats = new Set();

  function loadCollapsedCats() {
    try {
      const raw = localStorage.getItem(COLLAPSED_CATS_KEY);
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr)) {
          arr.forEach(id => collapsedCats.add(id));
          return;
        }
      }
    } catch (_) { /* ignore */ }
    // Sensible first-visit default: keep Site Analysis & Custom open, collapse the rest for a clean overview
    window.GD_CATEGORIES.forEach(cat => {
      if (cat.id !== 'siteAnalysis' && cat.id !== 'custom') collapsedCats.add(cat.id);
    });
  }

  function saveCollapsedCats() {
    try {
      localStorage.setItem(COLLAPSED_CATS_KEY, JSON.stringify(Array.from(collapsedCats)));
    } catch (_) { /* ignore */ }
  }

  loadCollapsedCats();

  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2400);
  }

  // ── I18N SYNC ──
  function applyI18n() {
    document.documentElement.lang = S.state.lang;
    document.title = `${S.t('appTitle')} — 1:100`;

    document.querySelectorAll('[data-i18n]').forEach(el => {
      el.textContent = S.t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      el.setAttribute('title', S.t(el.getAttribute('data-i18n-title')));
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      el.setAttribute('placeholder', S.t(el.getAttribute('data-i18n-placeholder')));
    });

    document.getElementById('btnLang').textContent = S.state.lang.toUpperCase();
    const styleLabel = document.getElementById('styleToggleLabel');
    styleLabel.textContent = S.state.colored ? S.t('styleColored') : S.t('styleSketch');
    document.body.classList.toggle('mode-sketch', !S.state.colored);

    renderCatalog();
    renderContextBar();
    renderSelectionToolbar();
    renderInspector();
  }

  // ── LEFT CATALOG SIDEBAR ──
  function renderCatalog() {
    const container = document.getElementById('catalogList');
    const query = (document.getElementById('catalogSearch').value || '').trim().toLowerCase();
    const lang = S.state.lang;
    container.innerHTML = '';

    window.GD_CATEGORIES.forEach(cat => {
      const items = window.GD_CATALOG.filter(it => {
        if (it.category !== cat.id) return false;
        if (!query) return true;
        const hay = `${it.name.cs} ${it.name.en} ${it.desc.cs} ${it.desc.en} ${it.num}`.toLowerCase();
        return hay.includes(query);
      });
      if (items.length === 0) return;

      const section = document.createElement('div');
      const isCollapsed = !query && collapsedCats.has(cat.id);
      section.className = `catalog-category${isCollapsed ? ' is-collapsed' : ' is-open'}`;

      const header = document.createElement('button');
      header.type = 'button';
      header.className = 'cat-header';
      header.setAttribute('aria-expanded', String(!isCollapsed));
      header.innerHTML = `
        <span class="cat-header-left">
          ${cat.icon ? `<span class="cat-icon" aria-hidden="true">${cat.icon}</span>` : ''}
          <span class="cat-title">${S.t(cat.i18nKey)}</span>
        </span>
        <span class="cat-header-right">
          <span class="cat-count">${items.length}</span>
          <span class="cat-chevron" aria-hidden="true">${isCollapsed ? '▸' : '▾'}</span>
        </span>
      `;
      header.addEventListener('click', () => {
        if (collapsedCats.has(cat.id)) collapsedCats.delete(cat.id);
        else collapsedCats.add(cat.id);
        saveCollapsedCats();
        renderCatalog();
      });
      section.appendChild(header);

      const grid = document.createElement('div');
      grid.className = `cat-grid${isCollapsed ? ' collapsed' : ''}`;

      items.forEach(it => {
        const card = document.createElement('div');
        card.className = 'catalog-card';
        card.draggable = true;
        card.title = `${it.name[lang]} (${it.desc[lang]})`;

        const vbW = Math.max(20, it.w * 20);
        const vbH = Math.max(20, it.h * 20);
        card.innerHTML = `
          <span class="card-num">${it.num}</span>
          ${it.isCustom ? '<button type="button" class="card-remove-btn" title="Remove">✕</button>' : ''}
          <div class="card-thumb">
            <svg viewBox="0 0 ${vbW} ${vbH}" preserveAspectRatio="xMidYMid meet">
              ${it.renderSvg(vbW, vbH, S.state.colored)}
            </svg>
          </div>
          <div class="card-name">${it.name[lang]}</div>
          <div class="card-dim">${it.desc[lang]}</div>
        `;

        if (it.isCustom) {
          const rmBtn = card.querySelector('.card-remove-btn');
          if (rmBtn) {
            rmBtn.addEventListener('click', e => {
              e.stopPropagation();
              if (window.confirm(S.t('customDeleteConfirm'))) {
                window.GD_CustomCatalog.removeCustomElement(it.id);
                renderCatalog();
                C.renderAll();
              }
            });
          }
        }

        card.addEventListener('dragstart', e => {
          e.dataTransfer.setData('text/garden-item', it.id);
          e.dataTransfer.effectAllowed = 'copy';
        });

        card.addEventListener('click', () => {
          const center = C.getViewCenterMeters();
          C.placeCatalogItem(it.id, center.x, center.y);
        });

        grid.appendChild(card);
      });

      section.appendChild(grid);
      container.appendChild(section);
    });
  }

  // ── CONTEXTUAL DRAW BAR ──
  function renderContextBar() {
    const bar = document.getElementById('contextBar');
    const presetsEl = document.getElementById('contextPresets');
    const hintEl = document.getElementById('contextHint');
    const tool = S.state.tool;

    presetsEl.innerHTML = '';
    if (tool === 'line') {
      bar.classList.remove('hidden');
      hintEl.textContent = S.t('lineHint');
      window.GD_LINE_PRESETS.forEach(pr => {
        const btn = document.createElement('button');
        btn.className = `preset-btn${S.state.linePreset === pr.id ? ' active' : ''}`;
        btn.innerHTML = `<span class="preset-swatch" style="background:${pr.color}"></span>${S.t(pr.i18nKey)}`;
        btn.addEventListener('click', () => {
          S.setOption('linePreset', pr.id);
          renderContextBar();
        });
        presetsEl.appendChild(btn);
      });
    } else if (tool === 'rect') {
      bar.classList.remove('hidden');
      hintEl.textContent = S.t('rectHint');
      window.GD_RECT_PRESETS.forEach(pr => {
        const btn = document.createElement('button');
        btn.className = `preset-btn${S.state.rectPreset === pr.id ? ' active' : ''}`;
        btn.innerHTML = `<span class="preset-swatch" style="background:${pr.fill}; border-color:${pr.stroke}"></span>${S.t(pr.i18nKey)}`;
        btn.addEventListener('click', () => {
          S.setOption('rectPreset', pr.id);
          renderContextBar();
        });
        presetsEl.appendChild(btn);
      });
    } else if (tool === 'text') {
      bar.classList.remove('hidden');
      hintEl.textContent = S.t('textHint');
    } else {
      bar.classList.add('hidden');
    }
  }

  // ── FLOATING SELECTION TOOLBAR ──
  function renderSelectionToolbar() {
    const bar = document.getElementById('selectionToolbar');
    if (!bar) return;
    const sel = S.state.selected;
    const ent = S.getSelectedEntity();
    if (!sel || !ent || ent.locked) {
      bar.classList.add('hidden');
      return;
    }

    const lang = S.state.lang;
    let title = ent.label || ent.text || '';
    if (!title && sel.kind === 'item') {
      const cat = window.GD_CATALOG_MAP[ent.catalogId];
      if (cat) title = cat.name[lang];
    } else if (!title && sel.kind === 'rect') {
      const pr = window.GD_RECT_PRESETS.find(p => p.id === ent.presetId);
      if (pr) title = S.t(pr.i18nKey);
    } else if (!title && sel.kind === 'line') {
      const pr = window.GD_LINE_PRESETS.find(p => p.id === ent.presetId);
      if (pr) title = S.t(pr.i18nKey);
    }

    const canRotate = sel.kind === 'item' || sel.kind === 'rect' || sel.kind === 'line';
    const canExtend = sel.kind === 'line' && !ent.closed;
    const cat = sel.kind === 'item' ? window.GD_CATALOG_MAP[ent.catalogId] : null;
    const hasThemes = !!(cat && cat.supportsColorTheme);
    const hasZoneColors = !!((cat && cat.supportsCustomColor) || sel.kind === 'rect');

    document.getElementById('selTbTitle').textContent = title;
    const extBtn = document.getElementById('selExtendLine');
    if (extBtn) {
      extBtn.style.display = canExtend ? '' : 'none';
      extBtn.textContent = S.t('extendLineShort');
    }
    const swEl = document.getElementById('selColorSwatches');
    if (swEl) {
      if (hasThemes) {
        swEl.style.display = 'inline-flex';
        const curTheme = ent.colorTheme || cat.defaultColorTheme || 'multicolor';
        swEl.innerHTML = window.GD_FLOWER_PALETTES.map(p => `
          <button type="button" class="flower-swatch-btn${p.id === curTheme ? ' active' : ''}"
            data-theme="${p.id}" title="${p.name[lang]}"
            style="background:${p.swatch}"></button>
        `).join('');
        swEl.querySelectorAll('.flower-swatch-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            const themeId = btn.getAttribute('data-theme');
            S.commit(() => { ent.colorTheme = themeId; }, 'prop');
          });
        });
      } else if (hasZoneColors && window.GD_ZONE_COLORS) {
        swEl.style.display = 'inline-flex';
        const curColor = (ent.customColor || (cat && cat.defaultColor) || '').toLowerCase();
        swEl.innerHTML = window.GD_ZONE_COLORS.slice(0, 7).map(c => `
          <button type="button" class="flower-swatch-btn${c.hex.toLowerCase() === curColor ? ' active' : ''}"
            data-color="${c.hex}" title="${c.name[lang]}"
            style="background:${c.hex}"></button>
        `).join('');
        swEl.querySelectorAll('.flower-swatch-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            const hex = btn.getAttribute('data-color');
            S.commit(() => { ent.customColor = hex; }, 'prop');
          });
        });
      } else {
        swEl.style.display = 'none';
        swEl.innerHTML = '';
      }
    }
    ['selRotL90', 'selRotL15', 'selRotR15', 'selRotR90'].forEach(id => {
      document.getElementById(id).style.display = canRotate ? '' : 'none';
    });
    bar.classList.remove('hidden');
  }

  function rotateSelectedBy(deltaDeg) {
    const sel = S.state.selected;
    const ent = S.getSelectedEntity();
    if (!sel || !ent || ent.locked) return;

    if (sel.kind === 'item' || sel.kind === 'rect') {
      S.commit(() => {
        ent.rotation = (((ent.rotation || 0) + deltaDeg) % 360 + 360) % 360;
        const clamped = C.clampBox(ent.x, ent.y, ent.w, ent.h, ent.rotation);
        ent.x = clamped.x;
        ent.y = clamped.y;
      }, 'rotate');
    } else if (sel.kind === 'line' && ent.points && ent.points.length >= 2) {
      const xs = ent.points.map(p => p.x);
      const ys = ent.points.map(p => p.y);
      const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
      const cy = (Math.min(...ys) + Math.max(...ys)) / 2;
      const rad = (deltaDeg * Math.PI) / 180;
      const cos = Math.cos(rad);
      const sin = Math.sin(rad);
      S.commit(proj => {
        ent.points = ent.points.map(pt => {
          const dx = pt.x - cx;
          const dy = pt.y - cy;
          let nx = Math.round((cx + dx * cos - dy * sin) * 100) / 100;
          let ny = Math.round((cy + dx * sin + dy * cos) * 100) / 100;
          if (S.state.keepInBounds) {
            nx = Math.max(0, Math.min(proj.gridW, nx));
            ny = Math.max(0, Math.min(proj.gridH, ny));
          }
          return { x: nx, y: ny };
        });
      }, 'rotate');
    }
  }

  // ── RIGHT INSPECTOR ──
  function renderInspector() {
    const body = document.getElementById('inspectorBody');
    const sel = S.state.selected;
    const ent = S.getSelectedEntity();

    if (!sel || !ent) {
      body.innerHTML = `
        <div class="empty-inspector">
          <p>${S.t('noSelection')}</p>
          <div class="tips-card">
            <h4>${S.t('quickTipsTitle')}</h4>
            <p>${S.t('quickTip1')}</p>
            <p>${S.t('quickTip2')}</p>
            <p>${S.t('quickTip3')}</p>
          </div>
        </div>
      `;
      return;
    }

    const lang = S.state.lang;
    let titleHtml = '';
    if (sel.kind === 'item') {
      const cat = window.GD_CATALOG_MAP[ent.catalogId];
      titleHtml = cat ? `<div class="prop-stat"><span>#${cat.num} ${cat.name[lang]}</span><span>${(ent.w * ent.h).toFixed(1)} m²</span></div>` : '';
    } else if (sel.kind === 'rect') {
      const pr = window.GD_RECT_PRESETS.find(p => p.id === ent.presetId);
      titleHtml = `<div class="prop-stat"><span>${pr ? S.t(pr.i18nKey) : ''}</span><span>${(ent.w * ent.h).toFixed(1)} m²</span></div>`;
    } else if (sel.kind === 'line') {
      const len = computeLineLength(ent);
      const area = ent.closed ? computePolygonArea(ent.points) : 0;
      titleHtml = `<div class="prop-stat"><span>${S.t('propLength')}: ${len.toFixed(2)} m</span><span>${ent.closed ? `${area.toFixed(1)} m²` : `${ent.points.length} pts`}</span></div>`;
    }

    let fieldsHtml = titleHtml;

    // Label / Text field
    const labelKey = sel.kind === 'label' ? 'text' : 'label';
    fieldsHtml += `
      <div class="prop-group">
        <label class="prop-label">${S.t('propLabel')}</label>
        <input class="prop-input" id="inspLabel" type="text" value="${escapeHtml(ent[labelKey] || '')}" />
      </div>
    `;

    // Style selector for rect / line
    if (sel.kind === 'rect') {
      fieldsHtml += `
        <div class="prop-group">
          <label class="prop-label">${S.t('propStyle')}</label>
          <select class="prop-select" id="inspPreset">
            ${window.GD_RECT_PRESETS.map(pr => `<option value="${pr.id}" ${pr.id === ent.presetId ? 'selected' : ''}>${S.t(pr.i18nKey)}</option>`).join('')}
          </select>
        </div>
      `;
    } else if (sel.kind === 'line') {
      const b = C.getLineBounds(ent.points);
      fieldsHtml += `
        ${!ent.closed && !ent.locked ? `<button type="button" class="action-btn primary" id="btnExtendLine" style="width:100%;justify-content:center">${S.t('extendLine')}</button>` : ''}
        <div class="prop-group">
          <label class="prop-label">${S.t('propStyle')}</label>
          <select class="prop-select" id="inspPreset">
            ${window.GD_LINE_PRESETS.map(pr => `<option value="${pr.id}" ${pr.id === ent.presetId ? 'selected' : ''}>${S.t(pr.i18nKey)}</option>`).join('')}
          </select>
        </div>
        <label class="prop-checkbox">
          <input type="checkbox" id="inspClosed" ${ent.closed ? 'checked' : ''} ${ent.points.length < 3 ? 'disabled' : ''} />
          <span>${S.t('closedShape')}</span>
        </label>
        <div class="prop-group">
          <label class="prop-label">${S.t('propRotation')}</label>
          <div class="rot-row">
            <button type="button" class="rot-btn" id="btnRotL90">↺ 90°</button>
            <button type="button" class="rot-btn" id="btnRotL15">↺ 15°</button>
            <button type="button" class="rot-btn" id="btnRotR15">↻ 15°</button>
            <button type="button" class="rot-btn" id="btnRotR90">↻ 90°</button>
          </div>
        </div>
        <div class="prop-group">
          <label class="prop-label">${S.t('propPosition')}</label>
          <div class="prop-row-2">
            <label class="prop-mini-field"><span>X</span><input id="inspX" type="number" step="0.1" value="${round2(b.minX)}" /></label>
            <label class="prop-mini-field"><span>Y</span><input id="inspY" type="number" step="0.1" value="${round2(b.minY)}" /></label>
          </div>
        </div>
        <div class="prop-group">
          <label class="prop-label">${S.t('propSize')}</label>
          <div class="prop-row-2">
            <label class="prop-mini-field"><span>W</span><input id="inspW" type="number" min="0.4" step="0.1" value="${round2(b.w)}" ${b.w <= 0.01 ? 'disabled' : ''} /></label>
            <label class="prop-mini-field"><span>H</span><input id="inspH" type="number" min="0.4" step="0.1" value="${round2(b.h)}" ${b.h <= 0.01 ? 'disabled' : ''} /></label>
          </div>
        </div>
        ${b.w > 0.05 && b.h > 0.05 ? `
          <label class="prop-checkbox">
            <input type="checkbox" id="inspKeepRatio" ${ent.keepRatio ? 'checked' : ''} />
            <span>${S.t('propKeepRatio')}</span>
          </label>
        ` : ''}
        <div class="prop-tip">${S.t('lineVertexHint')}</div>
      `;
    }

    // Position & Size & Rotation for item / rect
    if (sel.kind === 'item' || sel.kind === 'rect') {
      const deg = Math.round(ent.rotation || 0);
      const aabb = C.getRotatedAABB(ent.x, ent.y, ent.w, ent.h, ent.rotation || 0);
      const itemCat = sel.kind === 'item' ? window.GD_CATALOG_MAP[ent.catalogId] : null;
      const rectPreset = sel.kind === 'rect' ? (window.GD_RECT_PRESETS.find(p => p.id === ent.presetId) || window.GD_RECT_PRESETS[0]) : null;
      if (itemCat && itemCat.supportsColorTheme) {
        const curTheme = ent.colorTheme || itemCat.defaultColorTheme || 'multicolor';
        fieldsHtml += `
          <div class="prop-group">
            <label class="prop-label">${S.t('propColorTheme')}</label>
            <div class="theme-grid" id="inspThemeGrid">
              ${window.GD_FLOWER_PALETTES.map(p => `
                <button type="button" class="theme-chip${p.id === curTheme ? ' active' : ''}" data-theme="${p.id}">
                  <span class="theme-dot" style="background:${p.swatch}"></span>
                  <span>${p.name[lang]}</span>
                </button>
              `).join('')}
            </div>
          </div>
        `;
      }
      if ((itemCat && itemCat.supportsCustomColor) || sel.kind === 'rect') {
        const defaultHex = (itemCat && itemCat.defaultColor) || (rectPreset && rectPreset.stroke) || '#475569';
        const curHex = (ent.customColor || defaultHex).toLowerCase();
        fieldsHtml += `
          <div class="prop-group">
            <div class="prop-label-row">
              <label class="prop-label">${S.t('propColor')}</label>
              ${sel.kind === 'rect' && ent.customColor ? `<button type="button" class="prop-reset-link" id="btnResetColor">${S.t('propColorReset')}</button>` : ''}
            </div>
            <div class="zone-color-row" id="inspZoneColors">
              ${(window.GD_ZONE_COLORS || []).map(c => `
                <button type="button" class="zone-swatch-btn${ent.customColor && c.hex.toLowerCase() === curHex ? ' active' : (!ent.customColor && sel.kind === 'item' && c.hex.toLowerCase() === curHex ? ' active' : '')}"
                  data-color="${c.hex}" title="${c.name[lang]}"
                  style="background:${c.hex}"></button>
              `).join('')}
              <label class="zone-color-picker" title="${S.t('propColorCustom')}">
                <input id="inspCustomColor" type="color" value="${curHex}" />
                <span class="zone-color-picker-icon">🎨</span>
              </label>
            </div>
          </div>
        `;
      }
      const defOp = (itemCat && itemCat.defaultOpacity !== undefined)
        ? itemCat.defaultOpacity
        : (rectPreset && rectPreset.defaultOpacity !== undefined ? rectPreset.defaultOpacity : 1);
      const curOp = ent.opacity !== undefined ? ent.opacity : defOp;
      const curOpPct = Math.round(curOp * 100);
      fieldsHtml += `
        <div class="prop-group">
          <div class="prop-label-row">
            <label class="prop-label">${S.t('propOpacity')}</label>
            <span class="prop-value-badge" id="inspOpacityVal">${curOpPct} %</span>
          </div>
          <div class="opacity-row">
            <input id="inspOpacityRange" type="range" min="10" max="100" step="5" value="${curOpPct}" />
            <div class="opacity-presets">
              <button type="button" class="mini-pill${curOpPct === 30 ? ' active' : ''}" data-op="30">30%</button>
              <button type="button" class="mini-pill${curOpPct === 50 ? ' active' : ''}" data-op="50">50%</button>
              <button type="button" class="mini-pill${curOpPct === 75 ? ' active' : ''}" data-op="75">75%</button>
              <button type="button" class="mini-pill${curOpPct === 100 ? ' active' : ''}" data-op="100">100%</button>
            </div>
          </div>
        </div>
      `;
      fieldsHtml += `
        <div class="prop-group">
          <label class="prop-label">${S.t('propRotation')}</label>
          <div class="rot-row">
            <button type="button" class="rot-btn" id="btnRotL90">↺ 90°</button>
            <button type="button" class="rot-btn" id="btnRotL15">↺ 15°</button>
            <button type="button" class="rot-btn" id="btnRotR15">↻ 15°</button>
            <button type="button" class="rot-btn" id="btnRotR90">↻ 90°</button>
          </div>
          <div class="rot-slider-row">
            <input id="inspRotRange" type="range" min="0" max="360" step="5" value="${deg}" />
            <input class="prop-input" id="inspRot" type="number" step="15" value="${deg}" />
          </div>
        </div>
        <div class="prop-group">
          <label class="prop-label">${S.t('propPosition')}</label>
          <div class="prop-row-2">
            <label class="prop-mini-field"><span>X</span><input id="inspX" type="number" step="0.1" value="${round2(aabb.minX)}" /></label>
            <label class="prop-mini-field"><span>Y</span><input id="inspY" type="number" step="0.1" value="${round2(aabb.minY)}" /></label>
          </div>
        </div>
        <div class="prop-group">
          <label class="prop-label">${S.t('propSize')}</label>
          <div class="prop-row-2">
            <label class="prop-mini-field"><span>W</span><input id="inspW" type="number" min="0.3" step="0.1" value="${round2(ent.w)}" /></label>
            <label class="prop-mini-field"><span>H</span><input id="inspH" type="number" min="0.3" step="0.1" value="${round2(ent.h)}" /></label>
          </div>
        </div>
      `;
      if (sel.kind === 'item') {
        fieldsHtml += `
          <label class="prop-checkbox">
            <input type="checkbox" id="inspKeepRatio" ${ent.keepRatio ? 'checked' : ''} />
            <span>${S.t('propKeepRatio')}</span>
          </label>
        `;
      }
    }

    // Lock + Layer order + Duplicate + Delete
    fieldsHtml += `
      <label class="prop-checkbox">
        <input type="checkbox" id="inspLocked" ${ent.locked ? 'checked' : ''} />
        <span>${S.t('propLocked')}</span>
      </label>

      <div class="prop-group">
        <label class="prop-label">${S.t('propLayers')}</label>
        <div class="prop-layer-grid">
          <button type="button" class="prop-btn" id="btnLayerBack" title="${S.t('sendToBack')}">⤓</button>
          <button type="button" class="prop-btn" id="btnLayerDown">${S.t('sendBackward')}</button>
          <button type="button" class="prop-btn" id="btnLayerUp">${S.t('bringForward')}</button>
          <button type="button" class="prop-btn" id="btnLayerFront" title="${S.t('bringToFront')}">⤒</button>
        </div>
      </div>

      <div class="prop-actions">
        <button type="button" class="prop-btn" id="btnDuplicate">${S.t('duplicate')}</button>
        <button type="button" class="prop-btn danger" id="btnDelete">${S.t('deleteItem')}</button>
      </div>
    `;

    body.innerHTML = fieldsHtml;
    bindInspectorInputs(sel, ent);
  }

  function bindInspectorInputs(sel, ent) {
    const labelKey = sel.kind === 'label' ? 'text' : 'label';
    const inspLabel = document.getElementById('inspLabel');
    inspLabel.addEventListener('change', () => {
      S.commit(() => { ent[labelKey] = inspLabel.value; }, 'prop');
    });

    const inspPreset = document.getElementById('inspPreset');
    if (inspPreset) {
      inspPreset.addEventListener('change', () => {
        S.commit(() => { ent.presetId = inspPreset.value; }, 'prop');
      });
    }

    const inspClosed = document.getElementById('inspClosed');
    if (inspClosed) {
      inspClosed.addEventListener('change', () => {
        S.commit(() => { ent.closed = inspClosed.checked; }, 'prop');
      });
    }

    if (sel.kind === 'item' || sel.kind === 'rect' || sel.kind === 'line') {
      document.getElementById('btnRotL90').addEventListener('click', () => rotateSelectedBy(-90));
      document.getElementById('btnRotL15').addEventListener('click', () => rotateSelectedBy(-15));
      document.getElementById('btnRotR15').addEventListener('click', () => rotateSelectedBy(15));
      document.getElementById('btnRotR90').addEventListener('click', () => rotateSelectedBy(90));
    }

    if (sel.kind === 'line') {
      const btnExt = document.getElementById('btnExtendLine');
      if (btnExt) btnExt.addEventListener('click', () => C.startExtendingLine(ent.id, false));

      const applyLineTransform = (prop, rawVal) => {
        const val = parseFloat(rawVal);
        if (isNaN(val)) return;
        S.commit(proj => {
          const b = C.getLineBounds(ent.points);
          if (prop === 'x' || prop === 'y') {
            let dx = prop === 'x' ? val - b.minX : 0;
            let dy = prop === 'y' ? val - b.minY : 0;
            if (S.state.keepInBounds) {
              dx = Math.max(-b.minX, Math.min(proj.gridW - b.maxX, dx));
              dy = Math.max(-b.minY, Math.min(proj.gridH - b.maxY, dy));
            }
            ent.points = ent.points.map(pt => ({
              x: round2(pt.x + dx),
              y: round2(pt.y + dy)
            }));
          } else if (prop === 'w' && b.w > 0.01) {
            let targetW = Math.max(0.4, val);
            if (S.state.keepInBounds) targetW = Math.min(proj.gridW - b.minX, targetW);
            const sx = targetW / b.w;
            const sy = (ent.keepRatio && b.h > 0.01) ? sx : 1;
            ent.points = ent.points.map(pt => {
              let nx = round2(b.minX + (pt.x - b.minX) * sx);
              let ny = round2(b.minY + (pt.y - b.minY) * sy);
              if (S.state.keepInBounds) {
                nx = Math.max(0, Math.min(proj.gridW, nx));
                ny = Math.max(0, Math.min(proj.gridH, ny));
              }
              return { x: nx, y: ny };
            });
          } else if (prop === 'h' && b.h > 0.01) {
            let targetH = Math.max(0.4, val);
            if (S.state.keepInBounds) targetH = Math.min(proj.gridH - b.minY, targetH);
            const sy = targetH / b.h;
            const sx = (ent.keepRatio && b.w > 0.01) ? sy : 1;
            ent.points = ent.points.map(pt => {
              let nx = round2(b.minX + (pt.x - b.minX) * sx);
              let ny = round2(b.minY + (pt.y - b.minY) * sy);
              if (S.state.keepInBounds) {
                nx = Math.max(0, Math.min(proj.gridW, nx));
                ny = Math.max(0, Math.min(proj.gridH, ny));
              }
              return { x: nx, y: ny };
            });
          }
        }, 'prop');
      };

      const ix = document.getElementById('inspX');
      const iy = document.getElementById('inspY');
      const iw = document.getElementById('inspW');
      const ih = document.getElementById('inspH');
      if (ix) ix.addEventListener('change', () => applyLineTransform('x', ix.value));
      if (iy) iy.addEventListener('change', () => applyLineTransform('y', iy.value));
      if (iw) iw.addEventListener('change', () => applyLineTransform('w', iw.value));
      if (ih) ih.addEventListener('change', () => applyLineTransform('h', ih.value));

      const ikr = document.getElementById('inspKeepRatio');
      if (ikr) ikr.addEventListener('change', () => { S.commit(() => { ent.keepRatio = ikr.checked; }, 'prop'); });
    }

    if (sel.kind === 'item' || sel.kind === 'rect') {
      const themeGrid = document.getElementById('inspThemeGrid');
      if (themeGrid) {
        themeGrid.querySelectorAll('.theme-chip').forEach(btn => {
          btn.addEventListener('click', () => {
            const themeId = btn.getAttribute('data-theme');
            S.commit(() => { ent.colorTheme = themeId; }, 'prop');
          });
        });
      }

      const zoneColors = document.getElementById('inspZoneColors');
      if (zoneColors) {
        zoneColors.querySelectorAll('.zone-swatch-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            const hex = btn.getAttribute('data-color');
            S.commit(() => { ent.customColor = hex; }, 'prop');
          });
        });
      }
      const inspCustomColor = document.getElementById('inspCustomColor');
      if (inspCustomColor) {
        let colSnap = null;
        const ensureColSnap = () => { if (!colSnap) colSnap = S.cloneProject(S.state.project); };
        inspCustomColor.addEventListener('pointerdown', ensureColSnap);
        inspCustomColor.addEventListener('focus', ensureColSnap);
        inspCustomColor.addEventListener('input', () => {
          ensureColSnap();
          S.updateLive(() => { ent.customColor = inspCustomColor.value; }, 'live');
        });
        inspCustomColor.addEventListener('change', () => {
          ent.customColor = inspCustomColor.value;
          if (colSnap) { S.pushSnapshot(colSnap); colSnap = null; }
          else { S.commit(() => { ent.customColor = inspCustomColor.value; }, 'prop'); }
        });
      }
      const btnResetColor = document.getElementById('btnResetColor');
      if (btnResetColor) {
        btnResetColor.addEventListener('click', () => {
          S.commit(() => { delete ent.customColor; }, 'prop');
        });
      }

      const inspOpacityRange = document.getElementById('inspOpacityRange');
      if (inspOpacityRange) {
        let opSnap = null;
        const ensureOpSnap = () => { if (!opSnap) opSnap = S.cloneProject(S.state.project); };
        inspOpacityRange.addEventListener('pointerdown', ensureOpSnap);
        inspOpacityRange.addEventListener('focus', ensureOpSnap);
        inspOpacityRange.addEventListener('input', () => {
          ensureOpSnap();
          const pct = Math.max(10, Math.min(100, parseInt(inspOpacityRange.value, 10) || 100));
          const valEl = document.getElementById('inspOpacityVal');
          if (valEl) valEl.textContent = `${pct} %`;
          S.updateLive(() => { ent.opacity = Math.round(pct) / 100; }, 'live');
        });
        inspOpacityRange.addEventListener('change', () => {
          const pct = Math.max(10, Math.min(100, parseInt(inspOpacityRange.value, 10) || 100));
          if (opSnap) {
            ent.opacity = Math.round(pct) / 100;
            S.pushSnapshot(opSnap);
            opSnap = null;
            renderInspector();
          } else {
            S.commit(() => { ent.opacity = Math.round(pct) / 100; }, 'prop');
          }
        });
      }
      document.querySelectorAll('.opacity-presets .mini-pill').forEach(btn => {
        btn.addEventListener('click', () => {
          const pct = parseInt(btn.getAttribute('data-op'), 10);
          if (!isNaN(pct)) S.commit(() => { ent.opacity = pct / 100; }, 'prop');
        });
      });

      const bindNum = (id, prop, minVal = -999) => {
        const input = document.getElementById(id);
        if (!input) return;
        input.addEventListener('change', () => {
          const val = parseFloat(input.value);
          if (isNaN(val)) return;
          S.commit(proj => {
            const rot = ent.rotation || 0;
            let v = Math.max(minVal, val);
            if (prop === 'x' || prop === 'y') {
              const aabb = C.getRotatedAABB(ent.x, ent.y, ent.w, ent.h, rot);
              if (prop === 'x') ent.x = round2(ent.x + (v - aabb.minX));
              if (prop === 'y') ent.y = round2(ent.y + (v - aabb.minY));
            } else {
              if (S.state.keepInBounds) {
                const maxDim = Math.max(proj.gridW, proj.gridH);
                v = Math.min(maxDim, v);
              }
              if (prop === 'w' && ent.keepRatio && ent.w > 0) {
                const ratio = ent.h / ent.w;
                ent.w = v;
                ent.h = Math.max(0.3, round2(v * ratio));
              } else if (prop === 'h' && ent.keepRatio && ent.h > 0) {
                const ratio = ent.w / ent.h;
                ent.h = v;
                ent.w = Math.max(0.3, round2(v * ratio));
              } else {
                ent[prop] = v;
              }
            }
            const clamped = C.clampBox(ent.x, ent.y, ent.w, ent.h, rot);
            ent.x = clamped.x;
            ent.y = clamped.y;
          }, 'prop');
        });
      };
      bindNum('inspX', 'x', 0);
      bindNum('inspY', 'y', 0);
      bindNum('inspW', 'w', 0.3);
      bindNum('inspH', 'h', 0.3);

      const inspRot = document.getElementById('inspRot');
      inspRot.addEventListener('change', () => {
        const val = parseFloat(inspRot.value);
        if (!isNaN(val)) {
          S.commit(() => {
            ent.rotation = ((val % 360) + 360) % 360;
            const clamped = C.clampBox(ent.x, ent.y, ent.w, ent.h, ent.rotation);
            ent.x = clamped.x;
            ent.y = clamped.y;
          }, 'prop');
        }
      });

      const inspRotRange = document.getElementById('inspRotRange');
      if (inspRotRange) {
        let rangeSnap = null;
        inspRotRange.addEventListener('pointerdown', () => { rangeSnap = S.cloneProject(S.state.project); });
        inspRotRange.addEventListener('input', () => {
          const val = parseFloat(inspRotRange.value) % 360;
          S.updateLive(() => {
            ent.rotation = val;
            const clamped = C.clampBox(ent.x, ent.y, ent.w, ent.h, val);
            ent.x = clamped.x;
            ent.y = clamped.y;
          }, 'live');
        });
        inspRotRange.addEventListener('change', () => {
          if (rangeSnap) { S.pushSnapshot(rangeSnap); rangeSnap = null; }
        });
      }

      const inspKeepRatio = document.getElementById('inspKeepRatio');
      if (inspKeepRatio) {
        inspKeepRatio.addEventListener('change', () => {
          S.commit(() => { ent.keepRatio = inspKeepRatio.checked; }, 'prop');
        });
      }
    }

    document.getElementById('inspLocked').addEventListener('change', e => {
      S.commit(() => { ent.locked = e.target.checked; }, 'prop');
    });

    document.getElementById('btnLayerUp').addEventListener('click', () => moveLayer(sel, 1));
    document.getElementById('btnLayerDown').addEventListener('click', () => moveLayer(sel, -1));
    document.getElementById('btnLayerFront').addEventListener('click', () => moveLayer(sel, 'front'));
    document.getElementById('btnLayerBack').addEventListener('click', () => moveLayer(sel, 'back'));
    document.getElementById('btnDuplicate').addEventListener('click', duplicateSelected);
    document.getElementById('btnDelete').addEventListener('click', deleteSelected);
  }

  function moveLayer(sel, dir) {
    S.commit(() => {
      const col = S.getCollection(sel.kind);
      const idx = col.findIndex(e => e.id === sel.id);
      if (idx < 0) return;
      let next = idx;
      if (dir === 'front') next = col.length - 1;
      else if (dir === 'back') next = 0;
      else next = idx + dir;
      if (next < 0 || next >= col.length || next === idx) return;
      const [moved] = col.splice(idx, 1);
      col.splice(next, 0, moved);
    }, 'layer');
  }

  function duplicateSelected() {
    const sel = S.state.selected;
    const ent = S.getSelectedEntity();
    if (!sel || !ent) return;
    const copy = JSON.parse(JSON.stringify(ent));
    copy.id = S.uid(sel.kind.slice(0, 3));
    copy.locked = false;
    const offset = 1;
    if (sel.kind === 'line') {
      copy.points = copy.points.map(pt => ({
        x: Math.min(S.state.project.gridW, pt.x + offset),
        y: Math.min(S.state.project.gridH, pt.y + offset)
      }));
    } else if (sel.kind === 'label') {
      copy.x = Math.min(S.state.project.gridW - 1, copy.x + offset);
      copy.y = Math.min(S.state.project.gridH - 1, copy.y + offset);
    } else {
      copy.x = Math.min(S.state.project.gridW - copy.w, copy.x + offset);
      copy.y = Math.min(S.state.project.gridH - copy.h, copy.y + offset);
    }
    S.commit(() => {
      S.getCollection(sel.kind).push(copy);
    }, 'duplicate');
    S.setSelection({ kind: sel.kind, id: copy.id });
  }

  function deleteSelected() {
    const sel = S.state.selected;
    if (!sel) return;
    S.commit(() => {
      const col = S.getCollection(sel.kind);
      const idx = col.findIndex(e => e.id === sel.id);
      if (idx >= 0) col.splice(idx, 1);
    }, 'delete');
    S.setSelection(null);
  }

  function computeLineLength(line) {
    const pts = line.points || [];
    const count = line.closed ? pts.length : pts.length - 1;
    let total = 0;
    for (let i = 0; i < count; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      total += Math.hypot(b.x - a.x, b.y - a.y);
    }
    return total;
  }

  function computePolygonArea(pts) {
    if (!pts || pts.length < 3) return 0;
    let sum = 0;
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      sum += a.x * b.y - b.x * a.y;
    }
    return Math.abs(sum) / 2;
  }

  function round2(n) {
    return Math.round(n * 100) / 100;
  }

  function escapeHtml(str) {
    return String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  // ── TOOLBAR & SHORTCUTS ──
  function syncToolbar() {
    document.querySelectorAll('.tool-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-tool') === S.state.tool);
    });
    document.body.classList.remove('tool-select', 'tool-line', 'tool-rect', 'tool-text', 'tool-pan');
    document.body.classList.add(`tool-${S.state.tool}`);

    document.getElementById('btnUndo').disabled = S.state.history.length === 0;
    document.getElementById('btnRedo').disabled = S.state.future.length === 0;
    document.getElementById('inputGridW').value = S.state.project.gridW;
    document.getElementById('inputGridH').value = S.state.project.gridH;
    document.getElementById('selectSnap').value = String(S.state.snap);
    document.getElementById('chkKeepInBounds').checked = S.state.keepInBounds;
    const badge = document.getElementById('legendCountBadge');
    if (badge) badge.textContent = C.collectLegendEntries().length;
    document.getElementById('countReadout').textContent = S.totalCount();
  }

  function bindToolbar() {
    document.querySelectorAll('.tool-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        C.cancelDrawing();
        S.setTool(btn.getAttribute('data-tool'));
      });
    });

    document.getElementById('btnUndo').addEventListener('click', S.undo);
    document.getElementById('btnRedo').addEventListener('click', S.redo);

    const updateGridDim = () => {
      const w = Math.max(6, Math.min(100, parseInt(document.getElementById('inputGridW').value, 10) || 30));
      const h = Math.max(6, Math.min(100, parseInt(document.getElementById('inputGridH').value, 10) || 21));
      S.commit(proj => { proj.gridW = w; proj.gridH = h; }, 'gridSize');
      C.fitToView();
    };
    document.getElementById('inputGridW').addEventListener('change', updateGridDim);
    document.getElementById('inputGridH').addEventListener('change', updateGridDim);

    document.getElementById('selectSnap').addEventListener('change', e => {
      S.setOption('snap', parseFloat(e.target.value));
    });

    document.getElementById('chkKeepInBounds').addEventListener('change', e => {
      S.setOption('keepInBounds', e.target.checked);
    });

    document.getElementById('btnStyleToggle').addEventListener('click', () => {
      S.setOption('colored', !S.state.colored);
      applyI18n();
    });

    // Dedicated Legend Modal
    const legendModal = document.getElementById('legendModal');
    const openLegend = () => {
      document.getElementById('legendModalBody').innerHTML = C.buildLegendHtml();
      legendModal.classList.remove('hidden');
    };
    const closeLegend = () => legendModal.classList.add('hidden');

    document.getElementById('btnLegendModal').addEventListener('click', openLegend);
    document.getElementById('btnCloseLegend').addEventListener('click', closeLegend);
    document.getElementById('btnCloseLegendX').addEventListener('click', closeLegend);
    legendModal.addEventListener('click', e => {
      if (e.target === legendModal) closeLegend();
    });
    document.getElementById('btnPrintFromLegend').addEventListener('click', () => {
      closeLegend();
      showToast(S.t('printTip'));
      C.preparePrintSheet();
      window.print();
    });
    window.addEventListener('keydown', e => {
      if (e.key === 'Escape' && !legendModal.classList.contains('hidden')) closeLegend();
    });

    document.getElementById('btnLang').addEventListener('click', () => {
      S.setOption('lang', S.state.lang === 'cs' ? 'en' : 'cs');
      applyI18n();
    });

    document.getElementById('catalogSearch').addEventListener('input', renderCatalog);

    const btnExpandAll = document.getElementById('btnExpandAllCats');
    const btnCollapseAll = document.getElementById('btnCollapseAllCats');
    if (btnExpandAll) {
      btnExpandAll.addEventListener('click', () => {
        collapsedCats.clear();
        saveCollapsedCats();
        renderCatalog();
      });
    }
    if (btnCollapseAll) {
      btnCollapseAll.addEventListener('click', () => {
        window.GD_CATEGORIES.forEach(cat => collapsedCats.add(cat.id));
        saveCollapsedCats();
        renderCatalog();
      });
    }

    // Floating selection toolbar buttons
    document.getElementById('selExtendLine').addEventListener('click', () => {
      if (S.state.selected && S.state.selected.kind === 'line') {
        C.startExtendingLine(S.state.selected.id, false);
      }
    });
    document.getElementById('selRotL90').addEventListener('click', () => rotateSelectedBy(-90));
    document.getElementById('selRotL15').addEventListener('click', () => rotateSelectedBy(-15));
    document.getElementById('selRotR15').addEventListener('click', () => rotateSelectedBy(15));
    document.getElementById('selRotR90').addEventListener('click', () => rotateSelectedBy(90));
    document.getElementById('selDup').addEventListener('click', duplicateSelected);
    document.getElementById('selDel').addEventListener('click', deleteSelected);

    // Zoom controls
    document.getElementById('btnZoomIn').addEventListener('click', () => { C.zoomBy(1.2); C.renderSelection(); });
    document.getElementById('btnZoomOut').addEventListener('click', () => { C.zoomBy(1 / 1.2); C.renderSelection(); });
    document.getElementById('btnZoomFit').addEventListener('click', () => { C.fitToView(); C.renderSelection(); });

    // Save JSON (embeds any used custom elements so the project file is 100% portable!)
    document.getElementById('btnSaveJson').addEventListener('click', () => {
      const payload = Object.assign({}, S.state.project);
      if (window.GD_CustomCatalog) {
        const usedCustom = window.GD_CustomCatalog.exportUsedForProject(S.state.project);
        if (usedCustom.length > 0) payload.customElements = usedCustom;
      }
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `navrh-zahrady-${S.state.project.gridW}x${S.state.project.gridH}m.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast(S.t('savedNotice'));
    });

    // Load JSON
    const fileInput = document.getElementById('fileLoadJson');
    document.getElementById('btnLoadJson').addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', e => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          S.importProject(JSON.parse(reader.result));
          renderCatalog();
          C.fitToView();
        } catch (err) {
          alert(S.t('loadError'));
        }
      };
      reader.readAsText(file);
      fileInput.value = '';
    });

    // Custom Element / Open Pack Modal
    bindCustomModal();

    // Export PNG
    document.getElementById('btnExportPng').addEventListener('click', () => {
      C.exportPng();
      showToast(S.t('exportedNotice'));
    });

    // Print A4 (exact 1:100 scale: 1 cm = 1 m)
    window.addEventListener('beforeprint', () => C.preparePrintSheet());
    window.addEventListener('afterprint', () => C.cleanupPrintSheet());

    document.getElementById('btnPrint').addEventListener('click', () => {
      showToast(S.t('printTip'));
      C.preparePrintSheet();
      window.print();
    });

    // Clear all
    document.getElementById('btnClear').addEventListener('click', () => {
      if (S.totalCount() === 0) return;
      if (window.confirm(S.t('confirmClear'))) {
        C.cancelDrawing();
        S.clearProject();
      }
    });

    // Global keyboard shortcuts
    window.addEventListener('keydown', e => {
      const tag = e.target && e.target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      const ctrl = e.ctrlKey || e.metaKey;
      if (ctrl && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) S.redo(); else S.undo();
        return;
      }
      if (ctrl && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        S.redo();
        return;
      }
      if (ctrl && e.key.toLowerCase() === 'd') {
        e.preventDefault();
        duplicateSelected();
        return;
      }
      if (e.key === 'Delete' || e.key === 'Backspace') {
        if (S.state.selected) {
          e.preventDefault();
          deleteSelected();
        }
        return;
      }
      if (e.key.toLowerCase() === 'r' && S.state.selected) {
        const ent = S.getSelectedEntity();
        if (ent && !ent.locked && (S.state.selected.kind === 'item' || S.state.selected.kind === 'rect' || S.state.selected.kind === 'line')) {
          e.preventDefault();
          rotateSelectedBy(e.shiftKey ? -90 : 90);
        }
        return;
      }
      if (!ctrl) {
        const k = e.key.toLowerCase();
        if (k === 'v') { C.cancelDrawing(); S.setTool('select'); }
        else if (k === 'l') { C.cancelDrawing(); S.setTool('line'); }
        else if (k === 'b') { C.cancelDrawing(); S.setTool('rect'); }
        else if (k === 't') { C.cancelDrawing(); S.setTool('text'); }
        else if (k === 'h') { C.cancelDrawing(); S.setTool('pan'); }
      }
    });

    window.addEventListener('resize', () => {
      C.fitToView();
      C.renderSelection();
    });
  }

  function bindCustomModal() {
    const modal = document.getElementById('customModal');
    const previewBox = document.getElementById('customPreviewBox');
    const fileSvg = document.getElementById('fileCustomSvg');
    const nameIn = document.getElementById('inputCustomName');
    const wIn = document.getElementById('inputCustomW');
    const hIn = document.getElementById('inputCustomH');
    const ratioIn = document.getElementById('chkCustomKeepRatio');
    const submitBtn = document.getElementById('btnSubmitCustom');
    const filePack = document.getElementById('fileImportPack');

    let pendingSvg = null;

    const resetForm = () => {
      pendingSvg = null;
      nameIn.value = '';
      wIn.value = '3';
      hIn.value = '3';
      ratioIn.checked = true;
      submitBtn.disabled = true;
      previewBox.innerHTML = `<span class="custom-preview-empty">${escapeHtml(S.t('customPreviewEmpty'))}</span>`;
    };

    const openModal = () => {
      resetForm();
      modal.classList.remove('hidden');
    };
    const closeModal = () => modal.classList.add('hidden');

    document.getElementById('btnOpenCustomModal').addEventListener('click', openModal);
    document.getElementById('btnCloseCustom').addEventListener('click', closeModal);
    document.getElementById('btnCloseCustomX').addEventListener('click', closeModal);
    modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
    window.addEventListener('keydown', e => {
      if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeModal();
    });

    document.getElementById('btnPickCustomSvg').addEventListener('click', () => fileSvg.click());
    fileSvg.addEventListener('change', e => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const baseName = file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ');
      if (!nameIn.value.trim()) nameIn.value = baseName;

      if (file.type === 'image/svg+xml' || file.name.toLowerCase().endsWith('.svg')) {
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = window.GD_CustomCatalog.sanitizeSvgString(reader.result);
            pendingSvg = parsed.fullSvg;
            previewBox.innerHTML = parsed.fullSvg;
            // Guess aspect ratio from viewBox
            const parts = parsed.viewBox.trim().split(/[\s,]+/).map(Number);
            if (parts.length === 4 && parts[2] > 0 && parts[3] > 0) {
              const ratio = parts[2] / parts[3];
              const bw = parseFloat(wIn.value) || 3;
              hIn.value = String(Math.max(0.4, Math.round((bw / ratio) * 10) / 10));
            }
            submitBtn.disabled = false;
          } catch (_) {
            alert(S.t('customImportError'));
          }
        };
        reader.readAsText(file);
      } else {
        // PNG / WebP raster fallback wrapped cleanly inside SVG
        const reader = new FileReader();
        reader.onload = () => {
          const img = new Image();
          img.onload = () => {
            pendingSvg = window.GD_CustomCatalog.wrapImageAsSvg(reader.result, img.naturalWidth, img.naturalHeight);
            previewBox.innerHTML = pendingSvg;
            if (img.naturalWidth > 0 && img.naturalHeight > 0) {
              const ratio = img.naturalWidth / img.naturalHeight;
              const bw = parseFloat(wIn.value) || 3;
              hIn.value = String(Math.max(0.4, Math.round((bw / ratio) * 10) / 10));
            }
            submitBtn.disabled = false;
          };
          img.onerror = () => alert(S.t('customImportError'));
          img.src = reader.result;
        };
        reader.readAsDataURL(file);
      }
      fileSvg.value = '';
    });

    submitBtn.addEventListener('click', () => {
      if (!pendingSvg) return;
      const name = (nameIn.value || '').trim() || 'Custom';
      const w = Math.max(0.3, Math.min(50, parseFloat(wIn.value) || 2));
      const h = Math.max(0.3, Math.min(50, parseFloat(hIn.value) || 2));
      try {
        window.GD_CustomCatalog.addCustomElement({
          name,
          w,
          h,
          keepRatio: ratioIn.checked,
          svg: pendingSvg
        });
        renderCatalog();
        closeModal();
        showToast(S.t('customAddedNotice'));
      } catch (_) {
        alert(S.t('customImportError'));
      }
    });

    // Import open JSON pack
    document.getElementById('btnImportPack').addEventListener('click', () => filePack.click());
    filePack.addEventListener('change', e => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const count = window.GD_CustomCatalog.importPack(JSON.parse(reader.result));
          renderCatalog();
          closeModal();
          showToast(`${S.t('customPackImported')}${count}`);
        } catch (_) {
          alert(S.t('customImportError'));
        }
      };
      reader.readAsText(file);
      filePack.value = '';
    });

    // Export user's custom elements as an open JSON pack
    document.getElementById('btnExportPack').addEventListener('click', () => {
      if (window.GD_CustomCatalog.list().length === 0) {
        showToast(S.t('customPackEmpty'));
        return;
      }
      const pack = window.GD_CustomCatalog.exportPack();
      downloadJson(pack, 'vlastni-zahradni-prvky.json');
      showToast(S.t('customPackExported'));
    });

    // Download example pack so users / external app developers can inspect or test immediately
    document.getElementById('btnDownloadExamplePack').addEventListener('click', () => {
      const sample = window.GD_CustomCatalog.createExamplePack();
      downloadJson(sample, 'ukazkovy-balicek-prvku.json');
    });
  }

  function downloadJson(obj, filename) {
    const blob = new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  // ── BOOTSTRAP ──
  document.addEventListener('DOMContentLoaded', () => {
    C.init();
    bindToolbar();
    applyI18n();
    syncToolbar();

    S.subscribe((_state, reason) => {
      C.renderAll();
      syncToolbar();
      renderSelectionToolbar();
      if (reason === 'tool') renderContextBar();
      if (reason !== 'live') renderInspector();
      else updateLiveInspectorValues();
    });
  });

  function updateLiveInspectorValues() {
    const sel = S.state.selected;
    const ent = S.getSelectedEntity();
    if (!sel || !ent) return;
    const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
    if (sel.kind === 'item' || sel.kind === 'rect') {
      const aabb = C.getRotatedAABB(ent.x, ent.y, ent.w, ent.h, ent.rotation || 0);
      setVal('inspX', round2(aabb.minX));
      setVal('inspY', round2(aabb.minY));
      setVal('inspW', round2(ent.w));
      setVal('inspH', round2(ent.h));
      const deg = Math.round(ent.rotation || 0);
      setVal('inspRot', deg);
      setVal('inspRotRange', deg);
    } else if (sel.kind === 'line') {
      const b = C.getLineBounds(ent.points);
      setVal('inspX', round2(b.minX));
      setVal('inspY', round2(b.minY));
      setVal('inspW', round2(b.w));
      setVal('inspH', round2(b.h));
    }
  }
})();
