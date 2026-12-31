// Interactive 1:100 SVG Grid Canvas Engine (1 square = 1m x 1m)
window.GD_Canvas = (function () {
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const PX = 36; // 36 SVG units per 1 meter

  const S = window.GD_State;

  let svgEl, viewportEl, worldGroup, defsEl;
  let paperLayer, gridLayer, rulersLayer, rectsLayer, linesLayer, itemsLayer, labelsLayer, legendLayer, previewLayer, selectionLayer;

  // Viewport camera
  const cam = { x: 60, y: 50, zoom: 1 };

  // Interaction state
  let spaceHeld = false;
  let interaction = null; // { mode: 'pan'|'drag'|'resize'|'resizeLine'|'rotate'|'rotateLine'|'drawRect'|'dragVertex', ... }
  let activePolyline = null; // { points: [{x,y},...], cursor: {x,y}, extendLineId?: string, fromStart?: boolean }
  let hoverEndpoint = null; // { line, fromStart, point }

  function getLineBounds(points) {
    const xs = points.map(p => p.x);
    const ys = points.map(p => p.y);
    const minX = Math.min(...xs);
    const maxX = Math.max(...xs);
    const minY = Math.min(...ys);
    const maxY = Math.max(...ys);
    return {
      minX, minY, maxX, maxY,
      w: Math.round((maxX - minX) * 100) / 100,
      h: Math.round((maxY - minY) * 100) / 100,
      cx: (minX + maxX) / 2,
      cy: (minY + maxY) / 2
    };
  }

  function findOpenLineEndpoint(pt, maxDist = 0.5) {
    let best = null;
    let bestD = maxDist;
    for (const ln of S.state.project.lines) {
      if (ln.locked || ln.closed || !ln.points || ln.points.length < 2) continue;
      const first = ln.points[0];
      const last = ln.points[ln.points.length - 1];
      const dFirst = Math.hypot(pt.x - first.x, pt.y - first.y);
      if (dFirst < bestD) { bestD = dFirst; best = { line: ln, fromStart: true, point: first }; }
      const dLast = Math.hypot(pt.x - last.x, pt.y - last.y);
      if (dLast < bestD) { bestD = dLast; best = { line: ln, fromStart: false, point: last }; }
    }
    return best;
  }

  function startExtendingLine(lineId, fromStart = false) {
    const ln = S.state.project.lines.find(l => l.id === lineId);
    if (!ln || ln.locked || ln.closed || !ln.points || ln.points.length < 2) return;
    S.setOption('linePreset', ln.presetId);
    S.setTool('line');
    const pts = fromStart ? [...ln.points].reverse().map(p => ({ ...p })) : ln.points.map(p => ({ ...p }));
    activePolyline = {
      extendLineId: ln.id,
      fromStart,
      points: pts,
      cursor: { ...pts[pts.length - 1] }
    };
    hoverEndpoint = null;
    renderPreview();
  }

  function el(tag, attrs = {}, parent = null) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v !== undefined && v !== null) node.setAttribute(k, String(v));
    }
    if (parent) parent.appendChild(node);
    return node;
  }

  function init() {
    svgEl = document.getElementById('gardenSvg');
    viewportEl = document.getElementById('viewport');
    worldGroup = document.getElementById('worldGroup');
    defsEl = document.getElementById('svgDefs');
    paperLayer = document.getElementById('paperLayer');
    gridLayer = document.getElementById('gridLayer');
    rulersLayer = document.getElementById('rulersLayer');
    rectsLayer = document.getElementById('rectsLayer');
    linesLayer = document.getElementById('linesLayer');
    itemsLayer = document.getElementById('itemsLayer');
    labelsLayer = document.getElementById('labelsLayer');
    legendLayer = document.getElementById('legendLayer');
    previewLayer = document.getElementById('previewLayer');
    selectionLayer = document.getElementById('selectionLayer');

    buildPatterns();
    bindEvents();
    renderAll();
    fitToView();
  }

  function buildPatterns() {
    defsEl.innerHTML = `
      <filter id="paperShadow" x="-5%" y="-5%" width="110%" height="110%">
        <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#1a221d" flood-opacity="0.14"/>
      </filter>
      <pattern id="pat-hatch-color" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="10" height="10" fill="#e6e2d8"/>
        <line x1="0" y1="0" x2="0" y2="10" stroke="#7d776a" stroke-width="1.3" opacity="0.5"/>
      </pattern>
      <pattern id="pat-hatch-bw" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="10" height="10" fill="#ffffff"/>
        <line x1="0" y1="0" x2="0" y2="10" stroke="#222222" stroke-width="1.2" opacity="0.5"/>
      </pattern>
      <pattern id="pat-deck-color" width="12" height="12" patternUnits="userSpaceOnUse">
        <rect width="12" height="12" fill="#e8d6bc"/>
        <line x1="0" y1="6" x2="12" y2="6" stroke="#9b7b55" stroke-width="0.8" opacity="0.55"/>
        <line x1="0" y1="12" x2="12" y2="12" stroke="#9b7b55" stroke-width="0.8" opacity="0.55"/>
      </pattern>
      <pattern id="pat-deck-bw" width="12" height="12" patternUnits="userSpaceOnUse">
        <rect width="12" height="12" fill="#ffffff"/>
        <line x1="0" y1="6" x2="12" y2="6" stroke="#333333" stroke-width="0.7" opacity="0.45"/>
        <line x1="0" y1="12" x2="12" y2="12" stroke="#333333" stroke-width="0.7" opacity="0.45"/>
      </pattern>
      <pattern id="pat-grid-color" width="14" height="14" patternUnits="userSpaceOnUse">
        <rect width="14" height="14" fill="#dfdfd9"/>
        <path d="M 14 0 L 0 0 0 14" fill="none" stroke="#989a94" stroke-width="0.8" opacity="0.6"/>
      </pattern>
      <pattern id="pat-grid-bw" width="14" height="14" patternUnits="userSpaceOnUse">
        <rect width="14" height="14" fill="#fafafa"/>
        <path d="M 14 0 L 0 0 0 14" fill="none" stroke="#444444" stroke-width="0.7" opacity="0.45"/>
      </pattern>
      <pattern id="pat-wet-color" width="22" height="10" patternUnits="userSpaceOnUse">
        <rect width="22" height="10" fill="#cfe4ee"/>
        <line x1="2" y1="3" x2="12" y2="3" stroke="#3a7ca5" stroke-width="1" stroke-linecap="round" opacity="0.75"/>
        <line x1="9" y1="8" x2="20" y2="8" stroke="#3a7ca5" stroke-width="1" stroke-linecap="round" opacity="0.75"/>
      </pattern>
      <pattern id="pat-wet-bw" width="22" height="10" patternUnits="userSpaceOnUse">
        <rect width="22" height="10" fill="#ffffff"/>
        <line x1="2" y1="3" x2="12" y2="3" stroke="#222222" stroke-width="1" stroke-linecap="round" opacity="0.65"/>
        <line x1="9" y1="8" x2="20" y2="8" stroke="#222222" stroke-width="1" stroke-linecap="round" opacity="0.65"/>
      </pattern>
      <pattern id="pat-dry-color" width="14" height="14" patternUnits="userSpaceOnUse">
        <rect width="14" height="14" fill="#f3e7cb"/>
        <circle cx="3" cy="4" r="1.1" fill="#9c7936" opacity="0.7"/>
        <circle cx="10" cy="9" r="1.1" fill="#9c7936" opacity="0.7"/>
        <circle cx="7" cy="13" r="0.9" fill="#9c7936" opacity="0.55"/>
      </pattern>
      <pattern id="pat-dry-bw" width="14" height="14" patternUnits="userSpaceOnUse">
        <rect width="14" height="14" fill="#ffffff"/>
        <circle cx="3" cy="4" r="1.1" fill="#222222" opacity="0.65"/>
        <circle cx="10" cy="9" r="1.1" fill="#222222" opacity="0.65"/>
      </pattern>
    `;
  }

  function applyTransform() {
    worldGroup.setAttribute('transform', `translate(${cam.x.toFixed(2)}, ${cam.y.toFixed(2)}) scale(${cam.zoom.toFixed(4)})`);
    const zr = document.getElementById('zoomReadout');
    if (zr) zr.textContent = `${Math.round(cam.zoom * 100)}%`;
  }

  function fitToView() {
    const rect = viewportEl.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const p = S.state.project;
    const padX = 76;
    const padY = 76;
    const contentW = p.gridW * PX + padX;
    const contentH = p.gridH * PX + padY;
    const z = Math.min((rect.width - 28) / contentW, (rect.height - 64) / contentH, 1.45);
    cam.zoom = Math.max(0.25, z);
    cam.x = (rect.width - p.gridW * PX * cam.zoom) / 2 + 8;
    cam.y = (rect.height - p.gridH * PX * cam.zoom) / 2 - 6;
    applyTransform();
  }

  function zoomBy(factor, clientX, clientY) {
    const rect = viewportEl.getBoundingClientRect();
    const cx = clientX !== undefined ? clientX - rect.left : rect.width / 2;
    const cy = clientY !== undefined ? clientY - rect.top : rect.height / 2;
    const wx = (cx - cam.x) / cam.zoom;
    const wy = (cy - cam.y) / cam.zoom;
    const nextZoom = Math.max(0.22, Math.min(4.0, cam.zoom * factor));
    cam.x = cx - wx * nextZoom;
    cam.y = cy - wy * nextZoom;
    cam.zoom = nextZoom;
    applyTransform();
  }

  function clientToMeters(clientX, clientY) {
    const rect = viewportEl.getBoundingClientRect();
    const sx = clientX - rect.left;
    const sy = clientY - rect.top;
    const wx = (sx - cam.x) / cam.zoom;
    const wy = (sy - cam.y) / cam.zoom;
    return { x: wx / PX, y: wy / PX };
  }

  function getViewCenterMeters() {
    const rect = viewportEl.getBoundingClientRect();
    const m = clientToMeters(rect.left + rect.width / 2, rect.top + rect.height / 2);
    const p = S.state.project;
    return {
      x: Math.max(1, Math.min(p.gridW - 1, snap(m.x))),
      y: Math.max(1, Math.min(p.gridH - 1, snap(m.y)))
    };
  }

  function snap(v) {
    const step = S.state.snap;
    if (!step || step <= 0) return Math.round(v * 100) / 100;
    return Math.round(v / step) * step;
  }

  function clampPoint(pt) {
    if (!S.state.keepInBounds) return pt;
    const p = S.state.project;
    return {
      x: Math.max(0, Math.min(p.gridW, pt.x)),
      y: Math.max(0, Math.min(p.gridH, pt.y))
    };
  }

  function getRotatedAABB(x, y, w, h, rotation = 0) {
    const rad = ((rotation || 0) * Math.PI) / 180;
    const c = Math.abs(Math.cos(rad));
    const s = Math.abs(Math.sin(rad));
    const effW = w * c + h * s;
    const effH = w * s + h * c;
    const cx = x + w / 2;
    const cy = y + h / 2;
    return {
      cx, cy, effW, effH,
      minX: cx - effW / 2,
      minY: cy - effH / 2,
      maxX: cx + effW / 2,
      maxY: cy + effH / 2
    };
  }

  function clampBox(x, y, w, h, rotation = 0) {
    if (!S.state.keepInBounds) return { x, y, w, h };
    const p = S.state.project;
    const aabb = getRotatedAABB(x, y, w, h, rotation);
    const halfW = aabb.effW / 2;
    const halfH = aabb.effH / 2;
    const cx = aabb.effW >= p.gridW
      ? p.gridW / 2
      : Math.max(halfW, Math.min(p.gridW - halfW, aabb.cx));
    const cy = aabb.effH >= p.gridH
      ? p.gridH / 2
      : Math.max(halfH, Math.min(p.gridH - halfH, aabb.cy));
    return {
      x: Math.round((cx - w / 2) * 100) / 100,
      y: Math.round((cy - h / 2) * 100) / 100,
      w,
      h
    };
  }

  function fmt(n) {
    return (Math.round(n * 100) / 100).toString();
  }

  // ── RENDERING ──
  function renderGrid() {
    const p = S.state.project;
    const W = p.gridW * PX;
    const H = p.gridH * PX;

    paperLayer.innerHTML = '';
    gridLayer.innerHTML = '';
    rulersLayer.innerHTML = '';

    // Drafting paper background with margins for rulers
    el('rect', {
      x: -34, y: -30,
      width: W + 62, height: H + 62,
      rx: 4,
      fill: '#fcfbf8',
      stroke: '#d6d2c6',
      'stroke-width': 1,
      filter: 'url(#paperShadow)'
    }, paperLayer);

    // Pure white grid area
    el('rect', { x: 0, y: 0, width: W, height: H, fill: '#ffffff' }, paperLayer);

    // Sub-grid (0.5m) if snap <= 0.5
    if (S.state.snap > 0 && S.state.snap <= 0.5) {
      let subPath = '';
      for (let x = 0.5; x < p.gridW; x += 1) subPath += `M ${x * PX} 0 V ${H} `;
      for (let y = 0.5; y < p.gridH; y += 1) subPath += `M 0 ${y * PX} H ${W} `;
      el('path', { d: subPath, stroke: '#f0eee8', 'stroke-width': 0.7 }, gridLayer);
    }

    // 1m x 1m main grid lines (matching ctvercova-sit_A4-1.pdf!)
    let minorPath = '';
    let majorPath = '';
    for (let x = 0; x <= p.gridW; x++) {
      const cmd = `M ${x * PX} 0 V ${H} `;
      if (x % 5 === 0) majorPath += cmd; else minorPath += cmd;
    }
    for (let y = 0; y <= p.gridH; y++) {
      const cmd = `M 0 ${y * PX} H ${W} `;
      if (y % 5 === 0) majorPath += cmd; else minorPath += cmd;
    }
    el('path', { d: minorPath, stroke: '#c7c9c6', 'stroke-width': 0.9 }, gridLayer);
    el('path', { d: majorPath, stroke: '#9fa6a0', 'stroke-width': 1.25 }, gridLayer);

    // Outer crisp grid frame
    el('rect', { x: 0, y: 0, width: W, height: H, fill: 'none', stroke: '#6c7570', 'stroke-width': 1.5 }, gridLayer);

    // Rulers (meters)
    for (let x = 0; x <= p.gridW; x++) {
      const isMajor = x % 5 === 0;
      el('line', { x1: x * PX, y1: -5, x2: x * PX, y2: 0, stroke: isMajor ? '#4a554e' : '#a0a6a2', 'stroke-width': isMajor ? 1.2 : 0.8 }, rulersLayer);
      if (isMajor || p.gridW <= 40) {
        const txt = el('text', {
          x: x * PX, y: -9,
          'text-anchor': 'middle',
          'font-size': isMajor ? 10 : 8.5,
          'font-weight': isMajor ? 700 : 400,
          fill: isMajor ? '#2f3a34' : '#78807b'
        }, rulersLayer);
        txt.textContent = x;
      }
    }
    for (let y = 0; y <= p.gridH; y++) {
      const isMajor = y % 5 === 0;
      el('line', { x1: -5, y1: y * PX, x2: 0, y2: y * PX, stroke: isMajor ? '#4a554e' : '#a0a6a2', 'stroke-width': isMajor ? 1.2 : 0.8 }, rulersLayer);
      if (isMajor || p.gridH <= 32) {
        const txt = el('text', {
          x: -9, y: y * PX + 3.2,
          'text-anchor': 'end',
          'font-size': isMajor ? 10 : 8.5,
          'font-weight': isMajor ? 700 : 400,
          fill: isMajor ? '#2f3a34' : '#78807b'
        }, rulersLayer);
        txt.textContent = y;
      }
    }

    // Graphical 5 m (= 5 cm on 1:100 A4 print) verification scale bar below bottom-left
    const barMeters = Math.min(5, p.gridW);
    const barY = H + 9;
    const barH = 6;
    for (let m = 0; m < barMeters; m++) {
      el('rect', {
        x: m * PX, y: barY, width: PX, height: barH,
        fill: m % 2 === 0 ? '#2f3a34' : '#ffffff',
        stroke: '#2f3a34', 'stroke-width': 0.9
      }, rulersLayer);
    }
    const barLbl = el('text', {
      x: barMeters * PX + 6, y: barY + 6,
      'font-size': 9.2,
      'font-weight': 600,
      fill: '#4a554e'
    }, rulersLayer);
    barLbl.textContent = `0–${barMeters} m (${barMeters} cm @ 1:100)`;

    // Scale footer label
    const footer = el('text', {
      x: W, y: H + 20,
      'text-anchor': 'end',
      'font-size': 10.2,
      'font-weight': 600,
      fill: '#5c6660'
    }, rulersLayer);
    footer.textContent = `${S.t('appSubtitle')} • ${p.gridW} × ${p.gridH} m (${p.gridW * p.gridH} m²)`;
  }

  function getRectFill(preset, colored) {
    const suffix = colored ? 'color' : 'bw';
    if (preset.pattern === 'hatch') return `url(#pat-hatch-${suffix})`;
    if (preset.pattern === 'deck') return `url(#pat-deck-${suffix})`;
    if (preset.pattern === 'grid') return `url(#pat-grid-${suffix})`;
    if (preset.pattern === 'wet') return `url(#pat-wet-${suffix})`;
    if (preset.pattern === 'dry') return `url(#pat-dry-${suffix})`;
    return colored ? preset.fill : '#ffffff';
  }

  function renderRects() {
    rectsLayer.innerHTML = '';
    const colored = S.state.colored;
    for (const r of S.state.project.rects) {
      const preset = window.GD_RECT_PRESETS.find(pr => pr.id === r.presetId) || window.GD_RECT_PRESETS[0];
      const cx = (r.x + r.w / 2) * PX;
      const cy = (r.y + r.h / 2) * PX;
      const g = el('g', {
        class: `svg-item-group${r.locked ? ' locked' : ''}`,
        'data-kind': 'rect',
        'data-id': r.id,
        transform: `translate(${cx}, ${cy}) rotate(${r.rotation || 0}) translate(${-r.w * PX / 2}, ${-r.h * PX / 2})`
      }, rectsLayer);

      const effOpacity = r.opacity !== undefined ? r.opacity : (preset.defaultOpacity !== undefined ? preset.defaultOpacity : 1);
      const useCustomCol = colored && !!r.customColor;

      el('rect', {
        x: 0, y: 0,
        width: r.w * PX, height: r.h * PX,
        fill: useCustomCol ? r.customColor : getRectFill(preset, colored),
        'fill-opacity': useCustomCol ? 0.35 : undefined,
        stroke: useCustomCol ? r.customColor : (colored ? preset.stroke : '#1e2420'),
        'stroke-width': Math.max(1.4, preset.strokeWidth * PX * 0.45),
        opacity: effOpacity
      }, g);

      if (r.label) {
        const lbl = el('text', {
          x: (r.w * PX) / 2,
          y: (r.h * PX) / 2 - 2,
          'text-anchor': 'middle',
          'dominant-baseline': 'middle',
          'font-size': Math.max(10, Math.min(14, Math.min(r.w, r.h) * 4.2)),
          'font-weight': 700,
          fill: '#1e2420',
          'pointer-events': 'none'
        }, g);
        lbl.textContent = r.label;

        const dim = el('text', {
          x: (r.w * PX) / 2,
          y: (r.h * PX) / 2 + 12,
          'text-anchor': 'middle',
          'dominant-baseline': 'middle',
          'font-size': 9.5,
          fill: '#4a544e',
          'pointer-events': 'none'
        }, g);
        dim.textContent = `${fmt(r.w)} × ${fmt(r.h)} m`;
      }
    }
  }

  function renderLineDecorations(g, ptsPx, preset, colored, closed) {
    const stroke = colored ? preset.color : '#1e2420';
    const d = ptsPx.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ') + (closed ? ' Z' : '');

    // Invisible wide hit area for effortless clicking
    el('path', { d, fill: 'none', stroke: 'transparent', 'stroke-width': 16 }, g);

    if (preset.style === 'dashdot') {
      el('path', { d, fill: 'none', stroke, 'stroke-width': 2.6, 'stroke-dasharray': '12 5 2 5', 'stroke-linecap': 'round' }, g);
    } else if (preset.style === 'wall') {
      el('path', { d, fill: 'none', stroke: colored ? '#c5c1b8' : '#e5e5e5', 'stroke-width': preset.strokeWidth * PX, 'stroke-linejoin': 'miter', 'stroke-linecap': 'square' }, g);
      el('path', { d, fill: 'none', stroke, 'stroke-width': preset.strokeWidth * PX + 2, 'stroke-linejoin': 'miter', 'stroke-linecap': 'square', opacity: 0.25 }, g);
      el('path', { d, fill: 'none', stroke, 'stroke-width': 2, 'stroke-dasharray': '4 3' }, g);
    } else if (preset.style === 'wire') {
      el('path', { d, fill: 'none', stroke, 'stroke-width': 1.5 }, g);
      // Draw 'x' crosses along segments (like PDF page 4 #2)
      walkSegments(ptsPx, closed, 18, (x, y, ang) => {
        const s = 4;
        el('g', { transform: `translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${(ang * 180 / Math.PI).toFixed(1)})` }, g)
          .innerHTML = `<line x1="-${s}" y1="-${s}" x2="${s}" y2="${s}" stroke="${stroke}" stroke-width="1.3"/><line x1="-${s}" y1="${s}" x2="${s}" y2="-${s}" stroke="${stroke}" stroke-width="1.3"/>`;
      });
    } else if (preset.style === 'posts') {
      el('path', { d, fill: 'none', stroke, 'stroke-width': 1.8 }, g);
      walkSegments(ptsPx, closed, 42, (x, y, ang) => {
        el('rect', {
          x: x - 4, y: y - 4, width: 8, height: 8,
          fill: '#ffffff', stroke, 'stroke-width': 1.6,
          transform: `rotate(${(ang * 180 / Math.PI).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})`
        }, g);
      });
    } else if (preset.style === 'trimmedHedge') {
      el('path', { d, fill: 'none', stroke: colored ? '#9cc48e' : '#f2f2f2', 'stroke-width': preset.strokeWidth * PX, 'stroke-linecap': 'square', 'stroke-linejoin': 'miter' }, g);
      el('path', { d, fill: 'none', stroke, 'stroke-width': preset.strokeWidth * PX, 'stroke-dasharray': '2 5', 'stroke-linecap': 'butt', opacity: 0.55 }, g);
      el('path', { d, fill: 'none', stroke, 'stroke-width': 1.4, 'stroke-dasharray': '8 4' }, g);
    } else if (preset.style === 'wildHedge') {
      const r = preset.strokeWidth * PX * 0.48;
      walkSegments(ptsPx, closed, r * 1.15, (x, y) => {
        el('circle', {
          cx: x.toFixed(1), cy: y.toFixed(1), r: r.toFixed(1),
          fill: colored ? '#a8cfa0' : '#ffffff',
          'fill-opacity': 0.85,
          stroke, 'stroke-width': 1.3
        }, g);
      });
    } else if (preset.style === 'path') {
      el('path', { d, fill: 'none', stroke: colored ? '#dfd1bc' : '#f5f5f5', 'stroke-width': preset.strokeWidth * PX, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
      el('path', { d, fill: 'none', stroke: colored ? '#9c8668' : '#333333', 'stroke-width': preset.strokeWidth * PX, 'stroke-dasharray': '1 18', 'stroke-linecap': 'round', opacity: 0.45 }, g);
      el('path', { d, fill: 'none', stroke: colored ? '#8a7357' : '#222222', 'stroke-width': 1.1, 'stroke-dasharray': '5 5', opacity: 0.7 }, g);
    } else {
      // House wall / solid
      el('path', {
        d,
        fill: closed ? (colored ? 'rgba(230,226,216,0.45)' : 'rgba(0,0,0,0.03)') : 'none',
        stroke,
        'stroke-width': Math.max(2.6, preset.strokeWidth * PX * 0.85),
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round'
      }, g);
    }
  }

  function walkSegments(pts, closed, spacing, cb) {
    const count = closed ? pts.length : pts.length - 1;
    for (let i = 0; i < count; i++) {
      const a = pts[i];
      const b = pts[(i + 1) % pts.length];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const len = Math.hypot(dx, dy);
      if (len < 1) continue;
      const ang = Math.atan2(dy, dx);
      const steps = Math.max(1, Math.floor(len / spacing));
      for (let s = 0; s <= steps; s++) {
        const t = steps === 0 ? 0.5 : s / steps;
        cb(a.x + dx * t, a.y + dy * t, ang);
      }
    }
  }

  function renderLines() {
    linesLayer.innerHTML = '';
    const colored = S.state.colored;
    for (const ln of S.state.project.lines) {
      if (!ln.points || ln.points.length < 2) continue;
      const preset = window.GD_LINE_PRESETS.find(pr => pr.id === ln.presetId) || window.GD_LINE_PRESETS[0];
      const ptsPx = ln.points.map(pt => ({ x: pt.x * PX, y: pt.y * PX }));
      const g = el('g', {
        class: `svg-item-group${ln.locked ? ' locked' : ''}`,
        'data-kind': 'line',
        'data-id': ln.id
      }, linesLayer);
      renderLineDecorations(g, ptsPx, preset, colored, !!ln.closed);

      if (ln.label) {
        const mid = ptsPx[Math.floor(ptsPx.length / 2)];
        const txt = el('text', {
          x: mid.x, y: mid.y - 10,
          'text-anchor': 'middle',
          'font-size': 11,
          'font-weight': 700,
          fill: '#1e2420',
          'pointer-events': 'none'
        }, g);
        txt.textContent = ln.label;
      }
    }
  }

  function renderItems() {
    itemsLayer.innerHTML = '';
    const colored = S.state.colored;
    for (const item of S.state.project.items) {
      const cat = window.GD_CATALOG_MAP[item.catalogId];
      if (!cat) continue;
      const wPx = item.w * PX;
      const hPx = item.h * PX;
      const cx = (item.x + item.w / 2) * PX;
      const cy = (item.y + item.h / 2) * PX;
      const g = el('g', {
        class: `svg-item-group${item.locked ? ' locked' : ''}`,
        'data-kind': 'item',
        'data-id': item.id,
        transform: `translate(${cx}, ${cy}) rotate(${item.rotation || 0}) translate(${-wPx / 2}, ${-hPx / 2})`
      }, itemsLayer);

      // Transparent hit box so hollow elements (like rope climber) are easy to grab
      el('rect', { x: 0, y: 0, width: wPx, height: hPx, fill: 'transparent' }, g);

      // Render nested SVG scaled precisely to wPx x hPx
      // Dynamic-scale symbols (fences, walls, hedges, paths, slopes, zones) adapt pattern repeats smoothly to item.w / item.h!
      const vbW = Math.max(16, (cat.dynamicScale ? item.w : cat.w) * 20);
      const vbH = Math.max(16, (cat.dynamicScale ? item.h : cat.h) * 20);
      const effOpacity = item.opacity !== undefined ? item.opacity : (cat.defaultOpacity !== undefined ? cat.defaultOpacity : 1);
      const innerSvg = el('svg', {
        x: 0, y: 0, width: wPx, height: hPx,
        viewBox: `0 0 ${vbW} ${vbH}`,
        preserveAspectRatio: 'none',
        opacity: effOpacity < 1 ? effOpacity : undefined,
        'pointer-events': 'none'
      }, g);
      innerSvg.innerHTML = cat.renderSvg(vbW, vbH, colored, item);

      if (item.label) {
        const txt = el('text', {
          x: wPx / 2,
          y: hPx + 12,
          'text-anchor': 'middle',
          'font-size': 10,
          'font-weight': 600,
          fill: '#2a332e',
          'pointer-events': 'none'
        }, g);
        txt.textContent = item.label;
      }
    }
  }

  function renderLabels() {
    labelsLayer.innerHTML = '';
    for (const lb of S.state.project.labels) {
      const g = el('g', {
        class: `svg-item-group${lb.locked ? ' locked' : ''}`,
        'data-kind': 'label',
        'data-id': lb.id,
        transform: `translate(${lb.x * PX}, ${lb.y * PX})`
      }, labelsLayer);
      const fs = lb.fontSize || 13;
      const approxW = Math.max(36, lb.text.length * fs * 0.62 + 14);
      el('rect', {
        x: -approxW / 2, y: -fs * 0.85,
        width: approxW, height: fs * 1.55,
        rx: 4,
        fill: 'rgba(255,255,255,0.88)',
        stroke: '#b8b4a8',
        'stroke-width': 0.9
      }, g);
      const t = el('text', {
        x: 0, y: 2,
        'text-anchor': 'middle',
        'dominant-baseline': 'middle',
        'font-size': fs,
        'font-weight': 700,
        fill: '#1e2420'
      }, g);
      t.textContent = lb.text;
    }
  }

  function renderSelection() {
    selectionLayer.innerHTML = '';
    const sel = S.state.selected;
    if (!sel) return;
    const entity = S.getSelectedEntity();
    if (!entity) return;

    const invZ = 1 / cam.zoom;
    const hSize = 8 * invZ;

    if (sel.kind === 'item' || sel.kind === 'rect') {
      const wPx = entity.w * PX;
      const hPx = entity.h * PX;
      const cx = (entity.x + entity.w / 2) * PX;
      const cy = (entity.y + entity.h / 2) * PX;
      const g = el('g', {
        transform: `translate(${cx}, ${cy}) rotate(${entity.rotation || 0}) translate(${-wPx / 2}, ${-hPx / 2})`
      }, selectionLayer);

      el('rect', { x: 0, y: 0, width: wPx, height: hPx, class: 'sel-box' }, g);

      if (!entity.locked) {
        // Prominent rotate stem & circular knob with rotate icon
        const stemLen = 28 * invZ;
        const rotR = 11 * invZ;
        el('line', {
          x1: wPx / 2, y1: 0, x2: wPx / 2, y2: -stemLen,
          stroke: '#2f5d46', 'stroke-width': 2 * invZ
        }, g);
        const rotKnob = el('g', {
          transform: `translate(${wPx / 2}, ${-stemLen})`,
          style: 'cursor: grab'
        }, g);
        el('circle', {
          cx: 0, cy: 0, r: rotR,
          class: 'sel-rotate-handle',
          'data-handle': 'rotate'
        }, rotKnob);
        // Crisp ↻ circular arrow inside the knob
        const icS = invZ * 0.9;
        el('path', {
          d: `M ${-4.5 * icS} ${-1 * icS} A ${4.8 * icS} ${4.8 * icS} 0 1 1 ${-1 * icS} ${4.6 * icS}`,
          class: 'sel-rotate-icon'
        }, rotKnob);
        el('path', {
          d: `M ${-6.8 * icS} ${-3.2 * icS} L ${-4.5 * icS} ${-0.6 * icS} L ${-1.8 * icS} ${-2.4 * icS}`,
          class: 'sel-rotate-icon'
        }, rotKnob);

        // 8 resize handles
        const handles = [
          { name: 'nw', x: 0, y: 0, cur: 'nwse-resize' },
          { name: 'n', x: wPx / 2, y: 0, cur: 'ns-resize' },
          { name: 'ne', x: wPx, y: 0, cur: 'nesw-resize' },
          { name: 'e', x: wPx, y: hPx / 2, cur: 'ew-resize' },
          { name: 'se', x: wPx, y: hPx, cur: 'nwse-resize' },
          { name: 's', x: wPx / 2, y: hPx, cur: 'ns-resize' },
          { name: 'sw', x: 0, y: hPx, cur: 'nesw-resize' },
          { name: 'w', x: 0, y: hPx / 2, cur: 'ew-resize' }
        ];
        handles.forEach(hd => {
          el('rect', {
            x: hd.x - hSize / 2, y: hd.y - hSize / 2,
            width: hSize, height: hSize, rx: 1.5 * invZ,
            class: 'sel-handle',
            style: `cursor: ${hd.cur}`,
            'data-handle': hd.name
          }, g);
        });
      }

      // Dimension + rotation pill below box
      const rotDeg = Math.round(entity.rotation || 0);
      const badgeLabel = rotDeg ? `${fmt(entity.w)} × ${fmt(entity.h)} m • ${rotDeg}°` : `${fmt(entity.w)} × ${fmt(entity.h)} m`;
      drawBadge(g, wPx / 2, hPx + 18 * invZ, badgeLabel, invZ);
    } else if (sel.kind === 'line') {
      const pts = entity.points;
      const b = getLineBounds(pts);
      const bx = b.minX * PX;
      const by = b.minY * PX;
      const bw = b.w * PX;
      const bh = b.h * PX;
      const pad = 11 * invZ; // keeps bounding-box resize squares clearly separated from vertex circles

      // Highlight polyline path
      const d = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x * PX} ${p.y * PX}`).join(' ') + (entity.closed ? ' Z' : '');
      el('path', { d, class: 'sel-box', style: 'stroke: #2f5d46; stroke-dasharray: none; opacity: 0.45;' }, selectionLayer);

      // Bounding box around entire line object
      el('rect', {
        x: bx - pad, y: by - pad,
        width: bw + pad * 2, height: bh + pad * 2,
        class: 'sel-box'
      }, selectionLayer);

      if (!entity.locked) {
        // Rotate handle above padded bounding box
        const midX = bx + bw / 2;
        const topY = by - pad;
        const stemLen = 26 * invZ;
        const rotR = 11 * invZ;
        el('line', {
          x1: midX, y1: topY, x2: midX, y2: topY - stemLen,
          stroke: '#2f5d46', 'stroke-width': 2 * invZ
        }, selectionLayer);
        const rotKnob = el('g', {
          transform: `translate(${midX}, ${topY - stemLen})`,
          style: 'cursor: grab'
        }, selectionLayer);
        el('circle', {
          cx: 0, cy: 0, r: rotR,
          class: 'sel-rotate-handle',
          'data-handle': 'rotateLine'
        }, rotKnob);
        const icS = invZ * 0.9;
        el('path', {
          d: `M ${-4.5 * icS} ${-1 * icS} A ${4.8 * icS} ${4.8 * icS} 0 1 1 ${-1 * icS} ${4.6 * icS}`,
          class: 'sel-rotate-icon'
        }, rotKnob);
        el('path', {
          d: `M ${-6.8 * icS} ${-3.2 * icS} L ${-4.5 * icS} ${-0.6 * icS} L ${-1.8 * icS} ${-2.4 * icS}`,
          class: 'sel-rotate-icon'
        }, rotKnob);

        // Bounding-box resize handles (so user can resize drawn shape just like predefined objects!)
        const rx0 = bx - pad, ry0 = by - pad, rx1 = bx + bw + pad, ry1 = by + bh + pad;
        const rmx = (rx0 + rx1) / 2, rmy = (ry0 + ry1) / 2;
        const resizeHandles = [];
        if (b.w > 0.05 && b.h > 0.05) {
          resizeHandles.push(
            { name: 'nw', x: rx0, y: ry0, cur: 'nwse-resize' },
            { name: 'n',  x: rmx, y: ry0, cur: 'ns-resize' },
            { name: 'ne', x: rx1, y: ry0, cur: 'nesw-resize' },
            { name: 'e',  x: rx1, y: rmy, cur: 'ew-resize' },
            { name: 'se', x: rx1, y: ry1, cur: 'nwse-resize' },
            { name: 's',  x: rmx, y: ry1, cur: 'ns-resize' },
            { name: 'sw', x: rx0, y: ry1, cur: 'nesw-resize' },
            { name: 'w',  x: rx0, y: rmy, cur: 'ew-resize' }
          );
        } else if (b.w > 0.05) {
          resizeHandles.push(
            { name: 'w', x: rx0, y: rmy, cur: 'ew-resize' },
            { name: 'e', x: rx1, y: rmy, cur: 'ew-resize' }
          );
        } else if (b.h > 0.05) {
          resizeHandles.push(
            { name: 'n', x: rmx, y: ry0, cur: 'ns-resize' },
            { name: 's', x: rmx, y: ry1, cur: 'ns-resize' }
          );
        }
        resizeHandles.forEach(hd => {
          el('rect', {
            x: hd.x - hSize / 2, y: hd.y - hSize / 2,
            width: hSize, height: hSize, rx: 1.5 * invZ,
            class: 'sel-handle',
            style: `cursor: ${hd.cur}`,
            'data-handle': `lineResize:${hd.name}`
          }, selectionLayer);
        });

        // Midpoint '+' handles to insert new corners along any segment
        const segCount = entity.closed ? pts.length : pts.length - 1;
        for (let i = 0; i < segCount; i++) {
          const a = pts[i], c = pts[(i + 1) % pts.length];
          const len = Math.hypot(c.x - a.x, c.y - a.y);
          if (len >= 1.2) {
            const mx = ((a.x + c.x) / 2) * PX;
            const my = ((a.y + c.y) / 2) * PX;
            const mg = el('g', { transform: `translate(${mx}, ${my})` }, selectionLayer);
            el('circle', {
              cx: 0, cy: 0, r: 5.5 * invZ,
              class: 'sel-midpoint-handle',
              'data-midpoint': i
            }, mg);
            const ps = 2.6 * invZ;
            el('line', { x1: -ps, y1: 0, x2: ps, y2: 0, stroke: '#2f5d46', 'stroke-width': 1.4 * invZ, 'pointer-events': 'none' }, mg);
            el('line', { x1: 0, y1: -ps, x2: 0, y2: ps, stroke: '#2f5d46', 'stroke-width': 1.4 * invZ, 'pointer-events': 'none' }, mg);
          }
        }

        // Individual corner vertex handles
        pts.forEach((pt, idx) => {
          el('circle', {
            cx: pt.x * PX, cy: pt.y * PX,
            r: 5.2 * invZ,
            class: 'sel-vertex-handle',
            'data-vertex': idx
          }, selectionLayer);
        });
      }

      // Show segment lengths
      const segCount = entity.closed ? pts.length : pts.length - 1;
      for (let i = 0; i < segCount; i++) {
        const a = pts[i], c = pts[(i + 1) % pts.length];
        const len = Math.hypot(c.x - a.x, c.y - a.y);
        if (len >= 0.5) {
          drawBadge(selectionLayer, ((a.x + c.x) / 2) * PX, ((a.y + c.y) / 2) * PX - 15 * invZ, `${fmt(len)} m`, invZ);
        }
      }
      // Show overall W x H bounding box badge below the shape
      if (b.w > 0.05 && b.h > 0.05) {
        drawBadge(selectionLayer, bx + bw / 2, by + bh + pad + 16 * invZ, `${fmt(b.w)} × ${fmt(b.h)} m`, invZ);
      }
    } else if (sel.kind === 'label') {
      el('circle', { cx: entity.x * PX, cy: entity.y * PX, r: 5 * invZ, class: 'sel-handle' }, selectionLayer);
    }
  }

  function drawBadge(parent, x, y, text, invZ) {
    const fs = 10.5 * invZ;
    const padX = 6 * invZ;
    const w = text.length * fs * 0.62 + padX * 2;
    const h = 16 * invZ;
    el('rect', {
      x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 4 * invZ,
      class: 'dim-badge-bg', 'pointer-events': 'none'
    }, parent);
    const t = el('text', {
      x, y: y + fs * 0.34,
      'text-anchor': 'middle',
      'font-size': fs,
      class: 'dim-badge-text',
      'pointer-events': 'none'
    }, parent);
    t.textContent = text;
  }

  function renderPreview() {
    previewLayer.innerHTML = '';
    const invZ = 1 / cam.zoom;

    // Highlight snap-to-endpoint ring when hovering an existing open line in Line tool
    if (S.state.tool === 'line' && !activePolyline && hoverEndpoint) {
      const pt = hoverEndpoint.point;
      el('circle', {
        cx: pt.x * PX, cy: pt.y * PX, r: 10 * invZ,
        fill: 'rgba(47, 93, 70, 0.18)',
        stroke: '#2f5d46', 'stroke-width': 2.2 * invZ
      }, previewLayer);
      drawBadge(previewLayer, pt.x * PX, pt.y * PX - 18 * invZ, S.t('extendLineShort'), invZ);
    }

    if (activePolyline && activePolyline.points.length > 0) {
      const pts = activePolyline.points;
      const cur = activePolyline.cursor;
      const all = cur ? [...pts, cur] : pts;
      const d = all.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x * PX} ${p.y * PX}`).join(' ');
      el('path', {
        d, fill: 'none', stroke: '#2f5d46',
        'stroke-width': 2.2 * invZ, 'stroke-dasharray': `${6 * invZ} ${4 * invZ}`
      }, previewLayer);

      pts.forEach((pt, idx) => {
        el('circle', {
          cx: pt.x * PX, cy: pt.y * PX,
          r: (idx === 0 ? 5.5 : 4) * invZ,
          fill: idx === 0 ? '#2f5d46' : '#ffffff',
          stroke: '#2f5d46', 'stroke-width': 1.8 * invZ
        }, previewLayer);
      });

      if (cur) {
        const last = pts[pts.length - 1];
        const segLen = Math.hypot(cur.x - last.x, cur.y - last.y);
        el('circle', { cx: cur.x * PX, cy: cur.y * PX, r: 3.5 * invZ, fill: '#2563eb' }, previewLayer);
        if (segLen > 0.05) {
          drawBadge(previewLayer, ((last.x + cur.x) / 2) * PX, ((last.y + cur.y) / 2) * PX - 14 * invZ, `${fmt(segLen)} m`, invZ);
        }
      }
    }

    if (interaction && interaction.mode === 'drawRect') {
      const { x, y, w, h } = interaction.preview;
      if (w > 0.05 && h > 0.05) {
        el('rect', {
          x: x * PX, y: y * PX, width: w * PX, height: h * PX,
          fill: 'rgba(47, 93, 70, 0.16)',
          stroke: '#2f5d46', 'stroke-width': 1.8 * invZ,
          'stroke-dasharray': `${5 * invZ} ${3 * invZ}`
        }, previewLayer);
        drawBadge(previewLayer, (x + w / 2) * PX, (y + h / 2) * PX, `${fmt(w)} × ${fmt(h)} m (${fmt(w * h)} m²)`, invZ);
      }
    }
  }

  function escapeSvgText(str) {
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function collectLegendEntries() {
    const p = S.state.project;
    const lang = S.state.lang;
    const colored = S.state.colored;
    const entries = [];

    // 1. Group predefined garden items
    const itemGroups = new Map();
    for (const item of p.items) {
      const cat = window.GD_CATALOG_MAP[item.catalogId];
      if (!cat) continue;
      const themeId = item.colorTheme || '';
      const customCol = item.customColor || '';
      const customLbl = (item.label || '').trim();
      const key = `${item.catalogId}|${themeId}|${customCol}|${customLbl}`;
      if (!itemGroups.has(key)) {
        let name = customLbl || cat.name[lang] || cat.name.cs;
        if (cat.supportsColorTheme && themeId) {
          const pal = window.GD_FLOWER_PALETTES && window.GD_FLOWER_PALETTES.find(fp => fp.id === themeId);
          if (pal && !customLbl) name += ` (${pal.name[lang]})`;
        }
        itemGroups.set(key, {
          cat,
          sample: item,
          name,
          count: 0,
          totalArea: 0,
          w: item.w,
          h: item.h
        });
      }
      const grp = itemGroups.get(key);
      grp.count += 1;
      grp.totalArea += item.w * item.h;
    }
    itemGroups.forEach(g => {
      const vbW = Math.max(20, g.cat.w * 20);
      const vbH = Math.max(20, g.cat.h * 20);
      const iconSvg = `<svg viewBox="0 0 ${vbW} ${vbH}" preserveAspectRatio="xMidYMid meet">${g.cat.renderSvg(vbW, vbH, colored, g.sample)}</svg>`;
      const meta = g.count > 1
        ? `${fmt(g.w)} × ${fmt(g.h)} m • ${g.totalArea.toFixed(1)} m²`
        : `${fmt(g.w)} × ${fmt(g.h)} m (${(g.w * g.h).toFixed(1)} m²)`;
      entries.push({ iconSvg, name: g.name, qty: `${g.count}×`, meta });
    });

    // 2. Group drawn rectangles / areas (House, Terrace, etc.)
    const rectGroups = new Map();
    for (const r of p.rects) {
      const pr = window.GD_RECT_PRESETS.find(x => x.id === r.presetId) || window.GD_RECT_PRESETS[0];
      const name = (r.label || '').trim() || S.t(pr.i18nKey);
      const customCol = r.customColor || '';
      const key = `${r.presetId}|${customCol}|${name}`;
      if (!rectGroups.has(key)) {
        rectGroups.set(key, { preset: pr, customColor: customCol, name, count: 0, area: 0, w: r.w, h: r.h });
      }
      const grp = rectGroups.get(key);
      grp.count += 1;
      grp.area += r.w * r.h;
    }
    rectGroups.forEach(g => {
      const useCustomCol = colored && !!g.customColor;
      const fill = useCustomCol ? g.customColor : (colored ? g.preset.fill : '#ffffff');
      const fillOp = useCustomCol ? ' fill-opacity="0.35"' : '';
      const stroke = useCustomCol ? g.customColor : (colored ? g.preset.stroke : '#1e2420');
      let inner = '';
      if (!useCustomCol) {
        if (g.preset.pattern === 'hatch') inner = '<line x1="2" y1="22" x2="14" y2="2" stroke="#666" stroke-width="1"/><line x1="12" y1="22" x2="24" y2="2" stroke="#666" stroke-width="1"/><line x1="22" y1="22" x2="34" y2="2" stroke="#666" stroke-width="1"/>';
        else if (g.preset.pattern === 'deck') inner = '<line x1="2" y1="9" x2="34" y2="9" stroke="#8b643c" stroke-width="0.9"/><line x1="2" y1="15" x2="34" y2="15" stroke="#8b643c" stroke-width="0.9"/>';
        else if (g.preset.pattern === 'wet') inner = '<line x1="5" y1="9" x2="20" y2="9" stroke="#3a7ca5" stroke-width="1.2"/><line x1="14" y1="15" x2="30" y2="15" stroke="#3a7ca5" stroke-width="1.2"/>';
        else if (g.preset.pattern === 'dry') inner = '<circle cx="10" cy="9" r="1.4" fill="#9c7936"/><circle cx="22" cy="14" r="1.4" fill="#9c7936"/><circle cx="28" cy="8" r="1.4" fill="#9c7936"/>';
      }
      const iconSvg = `<svg viewBox="0 0 36 24"><rect x="2" y="2" width="32" height="20" rx="2" fill="${fill}"${fillOp} stroke="${stroke}" stroke-width="1.6"/>${inner}</svg>`;
      const meta = g.count > 1
        ? `${g.area.toFixed(1)} m²`
        : `${fmt(g.w)} × ${fmt(g.h)} m (${g.area.toFixed(1)} m²)`;
      entries.push({ iconSvg, name: g.name, qty: `${g.count}×`, meta });
    });

    // 3. Group drawn lines / fences / walls
    const lineGroups = new Map();
    for (const ln of p.lines) {
      if (!ln.points || ln.points.length < 2) continue;
      const pr = window.GD_LINE_PRESETS.find(x => x.id === ln.presetId) || window.GD_LINE_PRESETS[0];
      const name = (ln.label || '').trim() || S.t(pr.i18nKey);
      const key = `${ln.presetId}|${name}`;
      if (!lineGroups.has(key)) {
        lineGroups.set(key, { preset: pr, name, count: 0, len: 0 });
      }
      const pts = ln.points;
      const segs = ln.closed ? pts.length : pts.length - 1;
      let len = 0;
      for (let i = 0; i < segs; i++) {
        const a = pts[i], b = pts[(i + 1) % pts.length];
        len += Math.hypot(b.x - a.x, b.y - a.y);
      }
      const grp = lineGroups.get(key);
      grp.count += 1;
      grp.len += len;
    }
    lineGroups.forEach(g => {
      const stroke = colored ? g.preset.color : '#1e2420';
      const dash = g.preset.style === 'dashdot' ? 'stroke-dasharray="7 3 2 3"' : (g.preset.style === 'wire' ? 'stroke-dasharray="3 2"' : '');
      const iconSvg = `<svg viewBox="0 0 36 24"><line x1="3" y1="12" x2="33" y2="12" stroke="${stroke}" stroke-width="3.2" stroke-linecap="round" ${dash}/></svg>`;
      entries.push({ iconSvg, name: g.name, qty: `${g.count}×`, meta: `${S.t('propLength')}: ${g.len.toFixed(1)} m` });
    });

    return entries;
  }

  function buildLegendHtml() {
    const p = S.state.project;
    const entries = collectLegendEntries();
    if (entries.length === 0) {
      return `<div class="legend-empty">${escapeSvgText(S.t('legendEmpty'))}</div>`;
    }
    const summaryHtml = `
      <div class="legend-summary-bar">
        <span>${escapeSvgText(S.t('legendSummaryPlot'))}: <strong>${p.gridW} × ${p.gridH} m (${p.gridW * p.gridH} m²)</strong></span>
        <span>${escapeSvgText(S.t('legendSummaryTotal'))}: <strong>${S.totalCount()}</strong></span>
        <span><strong>1:100 (1 cm = 1 m)</strong></span>
      </div>
    `;
    const rowsHtml = entries.map(ent => `
      <div class="legend-row">
        <div class="legend-icon">${ent.iconSvg}</div>
        <div class="legend-info">
          <div class="legend-name">${escapeSvgText(ent.name)}</div>
          <div class="legend-meta">${escapeSvgText(ent.meta)}</div>
        </div>
        <span class="legend-qty">${escapeSvgText(ent.qty)}</span>
      </div>
    `).join('');
    return `${summaryHtml}<div class="legend-grid">${rowsHtml}</div>`;
  }

  function renderAll() {
    if (legendLayer) legendLayer.innerHTML = '';
    renderGrid();
    renderRects();
    renderLines();
    renderItems();
    renderLabels();
    renderSelection();
    renderPreview();
  }

  // ── POLYLINE HELPERS ──
  function finishPolyline(closed = false) {
    if (!activePolyline) return;
    const { points: pts, extendLineId, fromStart } = activePolyline;
    activePolyline = null;
    hoverEndpoint = null;

    if (pts.length >= 2) {
      if (extendLineId) {
        const finalPts = fromStart ? [...pts].reverse() : pts;
        S.commit(proj => {
          const existing = proj.lines.find(l => l.id === extendLineId);
          if (existing) {
            existing.points = finalPts;
            existing.closed = closed && finalPts.length >= 3;
          }
        }, 'extendLine');
        S.setSelection({ kind: 'line', id: extendLineId });
      } else {
        const id = S.uid('ln');
        S.commit(proj => {
          proj.lines.push({
            id,
            presetId: S.state.linePreset,
            points: pts,
            closed: closed && pts.length >= 3,
            label: '',
            keepRatio: false,
            locked: false
          });
        }, 'addLine');
        S.setSelection({ kind: 'line', id });
      }
    }
    renderPreview();
  }

  function cancelDrawing() {
    activePolyline = null;
    hoverEndpoint = null;
    interaction = null;
    renderPreview();
  }

  function constrainOrtho(origin, target, shiftKey) {
    if (!shiftKey || !origin) return target;
    const dx = target.x - origin.x;
    const dy = target.y - origin.y;
    const ang = Math.atan2(dy, dx);
    const snappedAng = Math.round(ang / (Math.PI / 4)) * (Math.PI / 4);
    const dist = Math.hypot(dx, dy);
    return clampPoint({
      x: snap(origin.x + Math.cos(snappedAng) * dist),
      y: snap(origin.y + Math.sin(snappedAng) * dist)
    });
  }

  // ── PLACE CATALOG ITEM ──
  function placeCatalogItem(catalogId, cxMeters, cyMeters) {
    const cat = window.GD_CATALOG_MAP[catalogId];
    if (!cat) return;
    const box = clampBox(snap(cxMeters - cat.w / 2), snap(cyMeters - cat.h / 2), cat.w, cat.h);
    const id = S.uid('itm');
    S.commit(proj => {
      proj.items.push({
        id,
        catalogId: cat.id,
        x: box.x,
        y: box.y,
        w: box.w,
        h: box.h,
        rotation: 0,
        label: '',
        colorTheme: cat.defaultColorTheme || undefined,
        customColor: cat.defaultColor || undefined,
        opacity: cat.defaultOpacity !== undefined ? cat.defaultOpacity : undefined,
        keepRatio: !!cat.keepRatio,
        locked: false
      });
    }, 'addItem');
    S.setTool('select');
    S.setSelection({ kind: 'item', id });
  }

  // ── EVENTS ──
  function bindEvents() {
    // Wheel zoom
    viewportEl.addEventListener('wheel', e => {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.12 : 1 / 1.12;
      zoomBy(factor, e.clientX, e.clientY);
      renderSelection();
    }, { passive: false });

    // Drag & drop from left catalog sidebar
    viewportEl.addEventListener('dragover', e => {
      e.preventDefault();
      viewportEl.classList.add('drag-over');
    });
    viewportEl.addEventListener('dragleave', () => {
      viewportEl.classList.remove('drag-over');
    });
    viewportEl.addEventListener('drop', e => {
      e.preventDefault();
      viewportEl.classList.remove('drag-over');
      const catalogId = e.dataTransfer.getData('text/garden-item');
      if (!catalogId) return;
      const pt = clampPoint(clientToMeters(e.clientX, e.clientY));
      placeCatalogItem(catalogId, pt.x, pt.y);
    });

    // Pointer down
    svgEl.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    svgEl.addEventListener('dblclick', onDoubleClick);
    svgEl.addEventListener('contextmenu', e => {
      if (S.state.tool === 'line' && activePolyline) {
        e.preventDefault();
        finishPolyline(false);
        return;
      }
      // Right-click a vertex handle on a selected line to delete that corner point
      const vtx = e.target && e.target.getAttribute && e.target.getAttribute('data-vertex');
      if (vtx !== null && vtx !== undefined && S.state.selected && S.state.selected.kind === 'line') {
        const ent = S.getSelectedEntity();
        if (ent && !ent.locked && ent.points.length > 2) {
          e.preventDefault();
          const idx = Number(vtx);
          S.commit(() => {
            ent.points.splice(idx, 1);
            if (ent.points.length < 3) ent.closed = false;
          }, 'deleteVertex');
        }
      }
    });

    // Spacebar pan
    window.addEventListener('keydown', e => {
      if (isTypingInInput(e.target)) return;
      if (e.code === 'Space' && !spaceHeld) {
        spaceHeld = true;
        document.body.classList.add('is-panning');
      }
      if (e.key === 'Enter' && activePolyline) {
        e.preventDefault();
        finishPolyline(false);
      }
      if (e.key === 'Escape') {
        cancelDrawing();
      }
    });
    window.addEventListener('keyup', e => {
      if (e.code === 'Space') {
        spaceHeld = false;
        document.body.classList.remove('is-panning', 'is-panning-active');
      }
    });
  }

  function isTypingInInput(target) {
    return target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT');
  }

  function onDoubleClick(e) {
    if (S.state.tool === 'line' && activePolyline) {
      e.preventDefault();
      // Remove duplicate last click point if identical
      const pts = activePolyline.points;
      if (pts.length >= 2) {
        const a = pts[pts.length - 1], b = pts[pts.length - 2];
        if (Math.hypot(a.x - b.x, a.y - b.y) < 0.05) pts.pop();
      }
      finishPolyline(false);
    }
  }

  function onPointerDown(e) {
    if (e.button === 1 || (e.button === 0 && (S.state.tool === 'pan' || spaceHeld))) {
      e.preventDefault();
      interaction = { mode: 'pan', startX: e.clientX, startY: e.clientY, origCamX: cam.x, origCamY: cam.y };
      document.body.classList.add('is-panning-active');
      return;
    }
    if (e.button !== 0) return;

    const rawPt = clientToMeters(e.clientX, e.clientY);
    const snappedPt = clampPoint({ x: snap(rawPt.x), y: snap(rawPt.y) });

    // Tool: LINE
    if (S.state.tool === 'line') {
      if (!activePolyline) {
        // Check if clicking an endpoint of an existing open line -> automatically continue/extend it!
        const ep = findOpenLineEndpoint(rawPt, 0.5);
        if (ep) {
          startExtendingLine(ep.line.id, ep.fromStart);
          return;
        }
        activePolyline = { points: [snappedPt], cursor: snappedPt };
      } else {
        const pts = activePolyline.points;
        const last = pts[pts.length - 1];
        const nextPt = constrainOrtho(last, snappedPt, e.shiftKey);
        // Check if closing back onto first point
        if (pts.length >= 3 && Math.hypot(nextPt.x - pts[0].x, nextPt.y - pts[0].y) < 0.45) {
          finishPolyline(true);
          return;
        }
        if (Math.hypot(nextPt.x - last.x, nextPt.y - last.y) >= 0.05) {
          pts.push(nextPt);
        }
      }
      renderPreview();
      return;
    }

    // Tool: RECT
    if (S.state.tool === 'rect') {
      interaction = {
        mode: 'drawRect',
        start: snappedPt,
        preview: { x: snappedPt.x, y: snappedPt.y, w: 0, h: 0 }
      };
      renderPreview();
      return;
    }

    // Tool: TEXT
    if (S.state.tool === 'text') {
      const text = window.prompt(S.t('promptLabelText'), S.t('defaultLabelText'));
      if (text && text.trim()) {
        const id = S.uid('lbl');
        S.commit(proj => {
          proj.labels.push({ id, x: snappedPt.x, y: snappedPt.y, text: text.trim(), fontSize: 13, locked: false });
        }, 'addLabel');
        S.setTool('select');
        S.setSelection({ kind: 'label', id });
      }
      return;
    }

    // Tool: SELECT
    const target = e.target;

    // 1. Rotate / Resize handle?
    const handle = target.getAttribute && target.getAttribute('data-handle');
    if (handle && S.state.selected) {
      const entity = S.getSelectedEntity();
      if (entity && !entity.locked) {
        const snapshot = S.cloneProject(S.state.project);
        if (handle === 'rotate') {
          interaction = {
            mode: 'rotate',
            entity,
            snapshot,
            cx: entity.x + entity.w / 2,
            cy: entity.y + entity.h / 2
          };
        } else if (handle === 'rotateLine') {
          const b = getLineBounds(entity.points);
          interaction = {
            mode: 'rotateLine',
            entity,
            snapshot,
            cx: b.cx,
            cy: b.cy,
            startAng: Math.atan2(rawPt.y - b.cy, rawPt.x - b.cx),
            origPoints: entity.points.map(p => ({ ...p }))
          };
        } else if (handle.startsWith('lineResize:')) {
          const dir = handle.split(':')[1];
          interaction = {
            mode: 'resizeLine',
            handle: dir,
            entity,
            snapshot,
            origBounds: getLineBounds(entity.points),
            origPoints: entity.points.map(p => ({ ...p })),
            startPt: rawPt
          };
        } else {
          interaction = {
            mode: 'resize',
            handle,
            entity,
            snapshot,
            orig: { x: entity.x, y: entity.y, w: entity.w, h: entity.h, rot: entity.rotation || 0 },
            startPt: rawPt
          };
        }
        return;
      }
    }

    // 2. Polyline midpoint '+' handle -> insert new vertex and start dragging it!
    const midAttr = target.getAttribute && target.getAttribute('data-midpoint');
    if (midAttr !== null && midAttr !== undefined && S.state.selected && S.state.selected.kind === 'line') {
      const entity = S.getSelectedEntity();
      if (entity && !entity.locked) {
        const segIdx = Number(midAttr);
        const a = entity.points[segIdx];
        const b = entity.points[(segIdx + 1) % entity.points.length];
        const newPt = clampPoint({ x: snap((a.x + b.x) / 2), y: snap((a.y + b.y) / 2) });
        const snapshot = S.cloneProject(S.state.project);
        const insertIdx = segIdx + 1;
        S.updateLive(() => {
          entity.points.splice(insertIdx, 0, newPt);
        }, 'live');
        interaction = {
          mode: 'dragVertex',
          entity,
          vertexIndex: insertIdx,
          snapshot,
          moved: true
        };
        return;
      }
    }

    // 3. Polyline vertex handle?
    const vtx = target.getAttribute && target.getAttribute('data-vertex');
    if (vtx !== null && vtx !== undefined && S.state.selected && S.state.selected.kind === 'line') {
      const entity = S.getSelectedEntity();
      if (entity && !entity.locked) {
        interaction = {
          mode: 'dragVertex',
          entity,
          vertexIndex: Number(vtx),
          snapshot: S.cloneProject(S.state.project)
        };
        return;
      }
    }

    // 3. Click on an existing element?
    const itemGroup = target.closest && target.closest('.svg-item-group');
    if (itemGroup) {
      const kind = itemGroup.getAttribute('data-kind');
      const id = itemGroup.getAttribute('data-id');
      S.setSelection({ kind, id });
      const entity = S.getSelectedEntity();
      if (entity && !entity.locked) {
        interaction = {
          mode: 'drag',
          kind,
          entity,
          snapshot: S.cloneProject(S.state.project),
          startPt: rawPt,
          origX: entity.x,
          origY: entity.y,
          origPoints: entity.points ? entity.points.map(p => ({ ...p })) : null,
          moved: false
        };
      }
      return;
    }

    // 4. Clicked empty canvas -> deselect
    S.setSelection(null);
  }

  function onPointerMove(e) {
    const rawPt = clientToMeters(e.clientX, e.clientY);
    const readout = document.getElementById('cursorReadout');
    if (readout) {
      const cx = Math.max(0, Math.min(S.state.project.gridW, rawPt.x));
      const cy = Math.max(0, Math.min(S.state.project.gridH, rawPt.y));
      readout.textContent = `${cx.toFixed(1)} × ${cy.toFixed(1)} m`;
    }

    if (S.state.tool === 'line' && !activePolyline) {
      const ep = findOpenLineEndpoint(rawPt, 0.5);
      const changed = (ep && !hoverEndpoint) || (!ep && hoverEndpoint) ||
        (ep && hoverEndpoint && (ep.line.id !== hoverEndpoint.line.id || ep.fromStart !== hoverEndpoint.fromStart));
      hoverEndpoint = ep;
      if (changed) renderPreview();
    }

    if (activePolyline && S.state.tool === 'line') {
      const snapped = clampPoint({ x: snap(rawPt.x), y: snap(rawPt.y) });
      const last = activePolyline.points[activePolyline.points.length - 1];
      activePolyline.cursor = constrainOrtho(last, snapped, e.shiftKey);
      renderPreview();
      return;
    }

    if (!interaction) return;

    if (interaction.mode === 'pan') {
      cam.x = interaction.origCamX + (e.clientX - interaction.startX);
      cam.y = interaction.origCamY + (e.clientY - interaction.startY);
      applyTransform();
      return;
    }

    if (interaction.mode === 'drawRect') {
      const cur = clampPoint({ x: snap(rawPt.x), y: snap(rawPt.y) });
      const s = interaction.start;
      interaction.preview = {
        x: Math.min(s.x, cur.x),
        y: Math.min(s.y, cur.y),
        w: Math.abs(cur.x - s.x),
        h: Math.abs(cur.y - s.y)
      };
      renderPreview();
      return;
    }

    if (interaction.mode === 'drag') {
      const dx = rawPt.x - interaction.startPt.x;
      const dy = rawPt.y - interaction.startPt.y;
      if (Math.hypot(dx, dy) > 0.04) interaction.moved = true;
      const ent = interaction.entity;

      S.updateLive(() => {
        if (interaction.kind === 'item' || interaction.kind === 'rect') {
          const rot = ent.rotation || 0;
          const aabb = getRotatedAABB(interaction.origX + dx, interaction.origY + dy, ent.w, ent.h, rot);
          let visX = snap(aabb.minX);
          let visY = snap(aabb.minY);
          // Snap flush to any of the 4 canvas borders even when element thickness/length is not a multiple of grid snap
          const p = S.state.project;
          const edgeTol = Math.max(0.25, (S.state.snap || 0.25) * 0.6);
          if (Math.abs(aabb.minX) <= edgeTol || aabb.minX < 0) visX = 0;
          else if (Math.abs(p.gridW - (aabb.minX + aabb.effW)) <= edgeTol || aabb.minX + aabb.effW > p.gridW) visX = p.gridW - aabb.effW;
          if (Math.abs(aabb.minY) <= edgeTol || aabb.minY < 0) visY = 0;
          else if (Math.abs(p.gridH - (aabb.minY + aabb.effH)) <= edgeTol || aabb.minY + aabb.effH > p.gridH) visY = p.gridH - aabb.effH;

          const nx = (visX + aabb.effW / 2) - ent.w / 2;
          const ny = (visY + aabb.effH / 2) - ent.h / 2;
          const clamped = clampBox(nx, ny, ent.w, ent.h, rot);
          ent.x = clamped.x;
          ent.y = clamped.y;
        } else if (interaction.kind === 'label') {
          const pt = clampPoint({ x: snap(interaction.origX + dx), y: snap(interaction.origY + dy) });
          ent.x = pt.x;
          ent.y = pt.y;
        } else if (interaction.kind === 'line') {
          let sdx = snap(dx), sdy = snap(dy);
          if (S.state.keepInBounds) {
            const p = S.state.project;
            const xs = interaction.origPoints.map(pt => pt.x);
            const ys = interaction.origPoints.map(pt => pt.y);
            sdx = Math.max(-Math.min(...xs), Math.min(p.gridW - Math.max(...xs), sdx));
            sdy = Math.max(-Math.min(...ys), Math.min(p.gridH - Math.max(...ys), sdy));
          }
          ent.points = interaction.origPoints.map(pt => ({ x: pt.x + sdx, y: pt.y + sdy }));
        }
      }, 'live');
      return;
    }

    if (interaction.mode === 'dragVertex') {
      const pt = clampPoint({ x: snap(rawPt.x), y: snap(rawPt.y) });
      interaction.moved = true;
      S.updateLive(() => {
        interaction.entity.points[interaction.vertexIndex] = pt;
      }, 'live');
      return;
    }

    if (interaction.mode === 'rotate') {
      interaction.moved = true;
      const angRad = Math.atan2(rawPt.y - interaction.cy, rawPt.x - interaction.cx);
      let deg = (angRad * 180 / Math.PI) + 90;
      if (!e.shiftKey) deg = Math.round(deg / 15) * 15;
      else deg = Math.round(deg);
      deg = ((deg % 360) + 360) % 360;
      S.updateLive(() => {
        interaction.entity.rotation = deg;
        const clamped = clampBox(interaction.entity.x, interaction.entity.y, interaction.entity.w, interaction.entity.h, deg);
        interaction.entity.x = clamped.x;
        interaction.entity.y = clamped.y;
      }, 'live');
      return;
    }

    if (interaction.mode === 'rotateLine') {
      interaction.moved = true;
      const curAng = Math.atan2(rawPt.y - interaction.cy, rawPt.x - interaction.cx);
      let deltaDeg = ((curAng - interaction.startAng) * 180) / Math.PI;
      if (!e.shiftKey) deltaDeg = Math.round(deltaDeg / 15) * 15;
      const rad = (deltaDeg * Math.PI) / 180;
      const cos = Math.cos(rad);
      const sin = Math.sin(rad);
      S.updateLive(() => {
        interaction.entity.points = interaction.origPoints.map(pt => {
          const dx = pt.x - interaction.cx;
          const dy = pt.y - interaction.cy;
          return clampPoint({
            x: Math.round((interaction.cx + dx * cos - dy * sin) * 100) / 100,
            y: Math.round((interaction.cy + dx * sin + dy * cos) * 100) / 100
          });
        });
      }, 'live');
      return;
    }

    if (interaction.mode === 'resizeLine') {
      interaction.moved = true;
      const ob = interaction.origBounds;
      const h = interaction.handle;
      const dx = rawPt.x - interaction.startPt.x;
      const dy = rawPt.y - interaction.startPt.y;
      const minDim = 0.5;

      let nx0 = ob.minX, ny0 = ob.minY, nx1 = ob.maxX, ny1 = ob.maxY;
      if (h.includes('e')) nx1 = Math.max(nx0 + minDim, snap(ob.maxX + dx));
      if (h.includes('w')) nx0 = Math.min(nx1 - minDim, snap(ob.minX + dx));
      if (h.includes('s')) ny1 = Math.max(ny0 + minDim, snap(ob.maxY + dy));
      if (h.includes('n')) ny0 = Math.min(ny1 - minDim, snap(ob.minY + dy));

      if (S.state.keepInBounds) {
        const p = S.state.project;
        nx0 = Math.max(0, nx0);
        ny0 = Math.max(0, ny0);
        nx1 = Math.min(p.gridW, nx1);
        ny1 = Math.min(p.gridH, ny1);
      }

      if ((interaction.entity.keepRatio || e.shiftKey) && ob.w > 0.05 && ob.h > 0.05) {
        const ratio = ob.w / ob.h;
        const curW = nx1 - nx0;
        const curH = ny1 - ny0;
        if (h === 'n' || h === 's' || (h.length === 2 && Math.abs(curH - ob.h) > Math.abs(curW - ob.w))) {
          const targetW = Math.max(minDim, Math.round(curH * ratio * 20) / 20);
          if (h.includes('w')) nx0 = nx1 - targetW;
          else if (h.includes('e')) nx1 = nx0 + targetW;
          else { nx0 = ob.cx - targetW / 2; nx1 = ob.cx + targetW / 2; }
        } else {
          const targetH = Math.max(minDim, Math.round((curW / ratio) * 20) / 20);
          if (h.includes('n')) ny0 = ny1 - targetH;
          else if (h.includes('s')) ny1 = ny0 + targetH;
          else { ny0 = ob.cy - targetH / 2; ny1 = ob.cy + targetH / 2; }
        }
      }

      const newW = nx1 - nx0;
      const newH = ny1 - ny0;
      S.updateLive(() => {
        interaction.entity.points = interaction.origPoints.map(pt => {
          const tx = ob.w > 0.001 ? (pt.x - ob.minX) / ob.w : 0;
          const ty = ob.h > 0.001 ? (pt.y - ob.minY) / ob.h : 0;
          return clampPoint({
            x: Math.round((ob.w > 0.001 ? nx0 + tx * newW : pt.x) * 100) / 100,
            y: Math.round((ob.h > 0.001 ? ny0 + ty * newH : pt.y) * 100) / 100
          });
        });
      }, 'live');
      return;
    }

    if (interaction.mode === 'resize') {
      interaction.moved = true;
      const o = interaction.orig;
      const h = interaction.handle;
      const rad = -(o.rot * Math.PI) / 180;
      const gdx = rawPt.x - interaction.startPt.x;
      const gdy = rawPt.y - interaction.startPt.y;
      // Local delta in element's unrotated frame
      const ldx = gdx * Math.cos(rad) - gdy * Math.sin(rad);
      const ldy = gdx * Math.sin(rad) + gdy * Math.cos(rad);

      let nw = o.w;
      let nh = o.h;
      let shiftX = 0;
      let shiftY = 0;
      const minDim = 0.3;

      if (h.includes('e')) { nw = Math.max(minDim, snap(o.w + ldx)); shiftX = (nw - o.w) / 2; }
      if (h.includes('w')) { nw = Math.max(minDim, snap(o.w - ldx)); shiftX = -(nw - o.w) / 2; }
      if (h.includes('s')) { nh = Math.max(minDim, snap(o.h + ldy)); shiftY = (nh - o.h) / 2; }
      if (h.includes('n')) { nh = Math.max(minDim, snap(o.h - ldy)); shiftY = -(nh - o.h) / 2; }

      if ((interaction.entity.keepRatio && !e.altKey) || e.shiftKey) {
        const ratio = o.w / o.h;
        if (h === 'n' || h === 's' || (h.length === 2 && Math.abs(nh - o.h) > Math.abs(nw - o.w))) {
          nw = Math.max(minDim, Math.round((nh * ratio) * 20) / 20);
          shiftX = h.includes('w') ? -(nw - o.w) / 2 : (h.includes('e') ? (nw - o.w) / 2 : 0);
        } else {
          nh = Math.max(minDim, Math.round((nw / ratio) * 20) / 20);
          shiftY = h.includes('n') ? -(nh - o.h) / 2 : (h.includes('s') ? (nh - o.h) / 2 : 0);
        }
      }

      // Rotate local center shift back into world space
      const fwd = (o.rot * Math.PI) / 180;
      const oldCx = o.x + o.w / 2;
      const oldCy = o.y + o.h / 2;
      const newCx = oldCx + shiftX * Math.cos(fwd) - shiftY * Math.sin(fwd);
      const newCy = oldCy + shiftX * Math.sin(fwd) + shiftY * Math.cos(fwd);

      const box = clampBox(newCx - nw / 2, newCy - nh / 2, nw, nh, o.rot);
      S.updateLive(() => {
        interaction.entity.x = Math.round(box.x * 100) / 100;
        interaction.entity.y = Math.round(box.y * 100) / 100;
        interaction.entity.w = Math.round(box.w * 100) / 100;
        interaction.entity.h = Math.round(box.h * 100) / 100;
      }, 'live');
    }
  }

  function onPointerUp() {
    if (!interaction) return;
    const mode = interaction.mode;

    if (mode === 'pan') {
      document.body.classList.remove('is-panning-active');
    } else if (mode === 'drawRect') {
      const r = interaction.preview;
      if (r.w >= 0.4 && r.h >= 0.4) {
        const preset = window.GD_RECT_PRESETS.find(pr => pr.id === S.state.rectPreset) || window.GD_RECT_PRESETS[0];
        const id = S.uid('rct');
        S.commit(proj => {
          proj.rects.push({
            id,
            presetId: preset.id,
            x: r.x, y: r.y, w: r.w, h: r.h,
            rotation: 0,
            opacity: preset.defaultOpacity !== undefined ? preset.defaultOpacity : undefined,
            label: preset.defaultLabel[S.state.lang] || preset.defaultLabel.cs,
            locked: false
          });
        }, 'addRect');
        S.setSelection({ kind: 'rect', id });
      }
    } else if ((mode === 'drag' || mode === 'resize' || mode === 'resizeLine' || mode === 'rotate' || mode === 'rotateLine' || mode === 'dragVertex') && interaction.moved) {
      S.pushSnapshot(interaction.snapshot);
    }

    interaction = null;
    renderPreview();
  }

  // ── PNG EXPORT ──
  function exportPng() {
    const p = S.state.project;
    const margin = 46;
    const vbX = -margin;
    const vbY = -margin;
    const vbW = p.gridW * PX + margin * 2;
    const vbH = p.gridH * PX + margin * 2 + 12;

    const clone = svgEl.cloneNode(true);
    clone.setAttribute('xmlns', SVG_NS);
    clone.setAttribute('viewBox', `${vbX} ${vbY} ${vbW} ${vbH}`);
    clone.setAttribute('width', vbW * 2);
    clone.setAttribute('height', vbH * 2);

    const wg = clone.querySelector('#worldGroup');
    wg.removeAttribute('transform');
    const selL = clone.querySelector('#selectionLayer');
    const prevL = clone.querySelector('#previewLayer');
    if (selL) selL.innerHTML = '';
    if (prevL) prevL.innerHTML = '';

    // Solid white background
    const bg = document.createElementNS(SVG_NS, 'rect');
    bg.setAttribute('x', vbX);
    bg.setAttribute('y', vbY);
    bg.setAttribute('width', vbW);
    bg.setAttribute('height', vbH);
    bg.setAttribute('fill', '#ffffff');
    clone.insertBefore(bg, clone.firstChild);

    const svgData = new XMLSerializer().serializeToString(clone);
    const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);

    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = vbW * 2;
      canvas.height = vbH * 2;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
      URL.revokeObjectURL(url);

      const link = document.createElement('a');
      link.download = `navrh-zahrady-${p.gridW}x${p.gridH}m.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    };
    img.src = url;
  }

  // ── EXACT 1:100 A4 PRINT PREPARATION (1 cm on paper = 1 m in reality) ──
  function preparePrintSheet() {
    const sheet = document.getElementById('printSheet');
    if (!sheet) return;
    const p = S.state.project;

    // Fit full rulers if grid fits inside A4 safe margins (<= 28 x 19 m);
    // otherwise print exact edge-to-edge 1 cm = 1 m grid like ctvercova-sit_A4-1.pdf!
    const includeOuterRulers = p.gridW <= 28 && p.gridH <= 19;
    const mL = includeOuterRulers ? 0.65 : 0;
    const mT = includeOuterRulers ? 0.58 : 0;
    const mR = includeOuterRulers ? 0.35 : 0;
    const mB = includeOuterRulers ? 0.85 : 0;

    const totalWcm = p.gridW + mL + mR;
    const totalHcm = p.gridH + mT + mB;

    const vbX = -mL * PX;
    const vbY = -mT * PX;
    const vbW = totalWcm * PX;
    const vbH = totalHcm * PX;

    const clone = svgEl.cloneNode(true);
    clone.removeAttribute('id');
    clone.setAttribute('xmlns', SVG_NS);
    clone.setAttribute('viewBox', `${vbX.toFixed(2)} ${vbY.toFixed(2)} ${vbW.toFixed(2)} ${vbH.toFixed(2)}`);
    // Physical cm dimensions guarantee exact 1:100 scale (1 m = 1 cm) when printed at 100%!
    clone.style.width = `${totalWcm.toFixed(2)}cm`;
    clone.style.height = `${totalHcm.toFixed(2)}cm`;

    // Namespace pattern/clipPath IDs inside the print clone so hidden on-screen SVG defs never shadow them
    const idMap = new Map();
    clone.querySelectorAll('[id]').forEach(node => {
      const oldId = node.getAttribute('id');
      if (['worldGroup', 'paperLayer', 'gridLayer', 'rulersLayer', 'rectsLayer', 'linesLayer', 'itemsLayer', 'labelsLayer', 'legendLayer', 'previewLayer', 'selectionLayer'].includes(oldId)) return;
      const newId = `prt_${oldId}`;
      idMap.set(oldId, newId);
      node.setAttribute('id', newId);
    });
    if (idMap.size > 0) {
      ['fill', 'stroke', 'clip-path', 'filter'].forEach(attr => {
        clone.querySelectorAll(`[${attr}^="url(#"]`).forEach(node => {
          const val = node.getAttribute(attr);
          const m = val && val.match(/^url\(#([^)]+)\)$/);
          if (m && idMap.has(m[1])) node.setAttribute(attr, `url(#${idMap.get(m[1])})`);
        });
      });
    }

    const wg = clone.querySelector('#worldGroup');
    if (wg) wg.removeAttribute('transform');

    const selL = clone.querySelector('#selectionLayer');
    const prevL = clone.querySelector('#previewLayer');
    if (selL) selL.innerHTML = '';
    if (prevL) prevL.innerHTML = '';

    // Remove screen drop shadow from paper rect for crisp print output
    const paperL = clone.querySelector('#paperLayer');
    if (paperL) {
      paperL.querySelectorAll('[filter]').forEach(n => n.removeAttribute('filter'));
    }

    // If edge-to-edge (e.g. 30x21 m), draw a compact 5 cm = 5 m calibration bar tucked at bottom-left
    if (!includeOuterRulers) {
      const rulersL = clone.querySelector('#rulersLayer');
      if (rulersL) {
        rulersL.innerHTML = '';
        const barMeters = Math.min(5, p.gridW);
        const bx = 10;
        const by = p.gridH * PX - 26;
        const gBar = el('g', {}, rulersL);
        el('rect', {
          x: bx - 4, y: by - 4, width: barMeters * PX + 110, height: 22, rx: 3,
          fill: 'rgba(255,255,255,0.92)', stroke: '#9fa6a0', 'stroke-width': 0.8
        }, gBar);
        for (let m = 0; m < barMeters; m++) {
          el('rect', {
            x: bx + m * PX, y: by + 2, width: PX, height: 6,
            fill: m % 2 === 0 ? '#1f2622' : '#ffffff',
            stroke: '#1f2622', 'stroke-width': 0.8
          }, gBar);
        }
        const lbl = el('text', {
          x: bx + barMeters * PX + 6, y: by + 8,
          'font-size': 8.5, 'font-weight': 700, fill: '#1f2622'
        }, gBar);
        lbl.textContent = `1:100 (1 cm = 1 m)`;
      }
    }

    sheet.innerHTML = '';
    const entries = collectLegendEntries();

    // Page 1: Exact 1:100 Garden Plan (1 cm = 1 m, unobstructed!)
    const page1 = document.createElement('div');
    page1.className = `print-page-plan${entries.length > 0 ? ' has-next' : ''}`;
    page1.appendChild(clone);
    sheet.appendChild(page1);

    // Page 2: Dedicated Legend Sheet (only appended if at least 1 element is placed)
    if (entries.length > 0) {
      const page2 = document.createElement('div');
      page2.className = 'print-page-legend';
      const today = new Date().toLocaleDateString(S.state.lang === 'cs' ? 'cs-CZ' : 'en-US');
      page2.innerHTML = `
        <div class="print-legend-header">
          <h1>${escapeSvgText(S.t('legendTitle'))}</h1>
          <span>${escapeSvgText(S.t('appTitle'))} • ${p.gridW} × ${p.gridH} m • 1:100 • ${today}</span>
        </div>
        ${buildLegendHtml()}
      `;
      sheet.appendChild(page2);
    }
  }

  function cleanupPrintSheet() {
    const sheet = document.getElementById('printSheet');
    if (sheet) sheet.innerHTML = '';
  }

  return {
    init,
    renderAll,
    renderSelection,
    fitToView,
    zoomBy,
    getViewCenterMeters,
    getLineBounds,
    getRotatedAABB,
    clampBox,
    startExtendingLine,
    placeCatalogItem,
    cancelDrawing,
    exportPng,
    collectLegendEntries,
    buildLegendHtml,
    preparePrintSheet,
    cleanupPrintSheet
  };
})();
