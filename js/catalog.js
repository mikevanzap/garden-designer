// Predefined Garden Elements Catalog (1:100 scale, real-world dimensions in meters)
// Includes all 26 functional elements + site drawing presets inspired by Czech landscape planning.
let _gdClipSeq = 0;
function nextClipId(prefix) { return `${prefix}_${++_gdClipSeq}`; }

window.GD_FLOWER_PALETTES = [
  {
    id: 'multicolor',
    name: { cs: 'Pestrobarevný', en: 'Multicolor' },
    swatch: 'conic-gradient(#facc15, #ef4444, #a855f7, #ec4899, #ffffff, #facc15)',
    petals: ['#facc15', '#ef4444', '#a855f7', '#ffffff', '#ec4899', '#f97316', '#ffffff', '#3b82f6'],
    centers: ['#92400e', '#fde047', '#fef08a', '#eab308']
  },
  {
    id: 'yellow',
    name: { cs: 'Do žluta + bílá', en: 'Yellow & White' },
    swatch: 'linear-gradient(135deg, #facc15 55%, #ffffff 55%)',
    petals: ['#facc15', '#fde047', '#ffffff', '#f59e0b', '#fef08a', '#ffffff', '#eab308'],
    centers: ['#92400e', '#b45309', '#f59e0b']
  },
  {
    id: 'purple',
    name: { cs: 'Do fialova + bílá', en: 'Purple & White' },
    swatch: 'linear-gradient(135deg, #9333ea 55%, #ffffff 55%)',
    petals: ['#9333ea', '#c084fc', '#ffffff', '#7e22ce', '#d8b4fe', '#ffffff', '#a855f7'],
    centers: ['#fde047', '#facc15', '#f59e0b']
  },
  {
    id: 'red',
    name: { cs: 'Do červena + bílá', en: 'Red & White' },
    swatch: 'linear-gradient(135deg, #dc2626 55%, #ffffff 55%)',
    petals: ['#dc2626', '#f87171', '#ffffff', '#ef4444', '#fb7185', '#ffffff', '#b91c1c'],
    centers: ['#fde047', '#fef08a', '#f59e0b']
  },
  {
    id: 'pink',
    name: { cs: 'Do růžova + bílá', en: 'Pink & White' },
    swatch: 'linear-gradient(135deg, #ec4899 55%, #ffffff 55%)',
    petals: ['#ec4899', '#f472b6', '#ffffff', '#f9a8d4', '#db2777', '#ffffff'],
    centers: ['#fde047', '#facc15', '#f59e0b']
  },
  {
    id: 'blue',
    name: { cs: 'Do modra + bílá', en: 'Blue & White' },
    swatch: 'linear-gradient(135deg, #2563eb 55%, #ffffff 55%)',
    petals: ['#2563eb', '#60a5fa', '#ffffff', '#818cf8', '#93c5fd', '#ffffff', '#3b82f6'],
    centers: ['#fde047', '#facc15', '#ffffff']
  }
];

window.GD_ZONE_COLORS = [
  { id: 'sky',    hex: '#0284c7', name: { cs: 'Modrá (vítr / vlhko)', en: 'Blue (wind / wet)' } },
  { id: 'teal',   hex: '#0d9488', name: { cs: 'Tyrkysová', en: 'Teal' } },
  { id: 'green',  hex: '#16a34a', name: { cs: 'Zelená (pěkný výhled)', en: 'Green (nice view)' } },
  { id: 'amber',  hex: '#eab308', name: { cs: 'Žlutá (slunce)', en: 'Yellow (sun)' } },
  { id: 'ochre',  hex: '#b4832c', name: { cs: 'Okrová (sucho)', en: 'Ochre (dry)' } },
  { id: 'orange', hex: '#ea580c', name: { cs: 'Oranžová (teplo)', en: 'Orange (warm)' } },
  { id: 'red',    hex: '#dc2626', name: { cs: 'Červená (hluk / clona)', en: 'Red (noise / screen)' } },
  { id: 'purple', hex: '#9333ea', name: { cs: 'Fialová (zóna)', en: 'Purple (zone)' } },
  { id: 'slate',  hex: '#475569', name: { cs: 'Šedá (stín)', en: 'Slate (shade)' } }
];

window.GD_CATEGORIES = [
  { id: 'custom', i18nKey: 'catCustom', icon: '★' },
  { id: 'siteAnalysis', i18nKey: 'catSiteAnalysis', icon: '🧭' },
  { id: 'terrainOrientation', i18nKey: 'catTerrainOrientation', icon: '⛰' },
  { id: 'fencesPaths', i18nKey: 'catFencesPaths', icon: '🧱' },
  { id: 'fireSeating', i18nKey: 'catFireSeating', icon: '🪑' },
  { id: 'water', i18nKey: 'catWater', icon: '💧' },
  { id: 'trees', i18nKey: 'catTrees', icon: '🌳' },
  { id: 'bedsUtility', i18nKey: 'catBedsUtility', icon: '🌱' },
  { id: 'kids', i18nKey: 'catKids', icon: '🛝' },
  { id: 'parking', i18nKey: 'catParking', icon: '🚗' }
];

window.GD_LINE_PRESETS = [
  { id: 'houseWall', i18nKey: 'lineHouseWall', color: '#1f2421', strokeWidth: 0.22, style: 'solid' },
  { id: 'boundary', i18nKey: 'lineBoundary', color: '#8b2f2f', strokeWidth: 0.14, style: 'dashdot' },
  { id: 'solidWall', i18nKey: 'lineSolidWall', color: '#5c5a55', strokeWidth: 0.30, style: 'wall' },
  { id: 'wireFence', i18nKey: 'lineWireFence', color: '#475569', strokeWidth: 0.10, style: 'wire' },
  { id: 'frontFence', i18nKey: 'lineFrontFence', color: '#334155', strokeWidth: 0.12, style: 'posts' },
  { id: 'trimmedHedge', i18nKey: 'lineTrimmedHedge', color: '#3d6b4a', strokeWidth: 0.55, style: 'trimmedHedge' },
  { id: 'wildHedge', i18nKey: 'lineWildHedge', color: '#4c7c52', strokeWidth: 0.85, style: 'wildHedge' },
  { id: 'path', i18nKey: 'linePath', color: '#b09a7d', strokeWidth: 1.0, style: 'path' }
];

window.GD_RECT_PRESETS = [
  { id: 'house', i18nKey: 'rectHouse', fill: '#e6e2d8', stroke: '#1f2421', strokeWidth: 0.18, pattern: 'hatch', defaultLabel: { cs: 'Dům', en: 'House' } },
  { id: 'terrace', i18nKey: 'rectTerrace', fill: '#e6d3b8', stroke: '#7c5d3b', strokeWidth: 0.10, pattern: 'deck', defaultLabel: { cs: 'Terasa', en: 'Terrace' } },
  { id: 'paved', i18nKey: 'rectPaved', fill: '#dcdcd7', stroke: '#6b6f6c', strokeWidth: 0.08, pattern: 'grid', defaultLabel: { cs: 'Zpevněná plocha', en: 'Paved Area' } },
  { id: 'lawn', i18nKey: 'rectLawn', fill: '#d6e6cf', stroke: '#4d7c57', strokeWidth: 0.08, pattern: 'none', defaultLabel: { cs: 'Záhon / Trávník', en: 'Lawn / Bed' } },
  { id: 'wet', i18nKey: 'rectWet', fill: '#cfe4ee', stroke: '#3a7ca5', strokeWidth: 0.08, pattern: 'wet', defaultOpacity: 0.5, defaultLabel: { cs: 'Zamokřené místo', en: 'Wet Area' } },
  { id: 'dry', i18nKey: 'rectDry', fill: '#f2e6c9', stroke: '#a98541', strokeWidth: 0.08, pattern: 'dry', defaultOpacity: 0.5, defaultLabel: { cs: 'Suché místo', en: 'Dry Area' } }
];

// Helper: each item defines an SVG drawing inside viewBox="0 0 100 100" (or custom aspect viewBox matching w:h)
// Using viewBox `0 0 ${w*20} ${h*20}` keeps strokes crisp and uniform at any scale!
window.GD_CATALOG = [
  // ── FIREPITS & SEATING ──
  {
    id: 'square-firepit',
    num: 1,
    category: 'fireSeating',
    name: { cs: 'Čtvercové ohniště', en: 'Square Firepit' },
    desc: { cs: '4 × 4 m', en: '4 × 4 m' },
    w: 4, h: 4, keepRatio: false,
    renderSvg: (W, H, colored) => `
      <rect x="1" y="1" width="${W-2}" height="${H-2}" fill="${colored ? '#ebe3d5' : '#ffffff'}" stroke="#1e2420" stroke-width="1.6"/>
      <rect x="${W*0.04}" y="${H*0.04}" width="${W*0.76}" height="${H*0.14}" fill="${colored ? '#d4b895' : '#f7f7f7'}" stroke="#1e2420" stroke-width="1.1"/>
      <rect x="${W*0.80}" y="${H*0.04}" width="${W*0.16}" height="${H*0.92}" fill="${colored ? '#d4b895' : '#f7f7f7'}" stroke="#1e2420" stroke-width="1.1"/>
      <circle cx="${W*0.48}" cy="${H*0.50}" r="${Math.min(W,H)*0.11}" fill="${colored ? '#e59a6e' : '#ffffff'}" stroke="#1e2420" stroke-width="1.5"/>
      <circle cx="${W*0.48}" cy="${H*0.50}" r="${Math.min(W,H)*0.05}" fill="none" stroke="#1e2420" stroke-width="0.9" stroke-dasharray="2 2"/>
      <rect x="${W*0.07}" y="${H*0.48}" width="${W*0.11}" height="${H*0.12}" fill="${colored ? '#c7a47c' : '#ffffff'}" stroke="#1e2420" stroke-width="1.1"/>
      <rect x="${W*0.12}" y="${H*0.76}" width="${W*0.12}" height="${H*0.11}" fill="${colored ? '#c7a47c' : '#ffffff'}" stroke="#1e2420" stroke-width="1.1"/>
      <rect x="${W*0.52}" y="${H*0.81}" width="${W*0.12}" height="${H*0.11}" fill="${colored ? '#c7a47c' : '#ffffff'}" stroke="#1e2420" stroke-width="1.1"/>
    `
  },
  {
    id: 'round-firepit',
    num: 2,
    category: 'fireSeating',
    name: { cs: 'Kruhové ohniště', en: 'Round Firepit' },
    desc: { cs: 'průměr 4 m', en: 'diameter 4 m' },
    w: 4, h: 4, keepRatio: true,
    renderSvg: (W, H, colored) => {
      const r = Math.min(W, H) / 2 - 1.2;
      const cx = W / 2, cy = H / 2;
      return `
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="${colored ? '#ebe3d5' : '#ffffff'}" stroke="#1e2420" stroke-width="1.6"/>
        <circle cx="${cx}" cy="${cy}" r="${r*0.26}" fill="${colored ? '#e59a6e' : '#ffffff'}" stroke="#1e2420" stroke-width="1.5"/>
        <rect x="${cx-r*0.22}" y="${cy-r*0.76}" width="${r*0.24}" height="${r*0.24}" fill="${colored ? '#c7a47c' : '#ffffff'}" stroke="#1e2420" stroke-width="1.1"/>
        <rect x="${cx-r*0.72}" y="${cy-r*0.36}" width="${r*0.24}" height="${r*0.24}" fill="${colored ? '#c7a47c' : '#ffffff'}" stroke="#1e2420" stroke-width="1.1"/>
        <rect x="${cx+r*0.36}" y="${cy-r*0.64}" width="${r*0.24}" height="${r*0.24}" transform="rotate(35 ${cx+r*0.48} ${cy-r*0.52})" fill="${colored ? '#c7a47c' : '#ffffff'}" stroke="#1e2420" stroke-width="1.1"/>
        <rect x="${cx-r*0.76}" y="${cy+r*0.35}" width="${r*0.68}" height="${r*0.22}" transform="rotate(42 ${cx-r*0.42} ${cy+r*0.46})" fill="${colored ? '#d4b895' : '#f7f7f7'}" stroke="#1e2420" stroke-width="1.1"/>
        <rect x="${cx+r*0.18}" y="${cy+r*0.34}" width="${r*0.64}" height="${r*0.22}" transform="rotate(-55 ${cx+r*0.50} ${cy+r*0.45})" fill="${colored ? '#d4b895' : '#f7f7f7'}" stroke="#1e2420" stroke-width="1.1"/>
      `;
    }
  },
  {
    id: 'pergola',
    num: 20,
    category: 'fireSeating',
    name: { cs: 'Pergola s posezením', en: 'Pergola w/ Dining' },
    desc: { cs: '4 × 4 m (6–8 osob)', en: '4 × 4 m (6–8 people)' },
    w: 4, h: 4, keepRatio: false,
    renderSvg: (W, H, colored) => `
      <rect x="1.5" y="1.5" width="${W-3}" height="${H-3}" fill="${colored ? '#efe3cf' : '#ffffff'}" stroke="#1e2420" stroke-width="1.6"/>
      <rect x="4" y="4" width="${W-8}" height="${H-8}" fill="none" stroke="#1e2420" stroke-width="0.9"/>
      <line x1="1.5" y1="6.5" x2="${W-1.5}" y2="6.5" stroke="#1e2420" stroke-width="1.0"/>
      <line x1="1.5" y1="${H-6.5}" x2="${W-1.5}" y2="${H-6.5}" stroke="#1e2420" stroke-width="1.0"/>
      <rect x="${W*0.26}" y="${H*0.36}" width="${W*0.48}" height="${H*0.28}" fill="${colored ? '#d6b286' : '#ffffff'}" stroke="#1e2420" stroke-width="1.4"/>
      ${[0.30, 0.45, 0.60].map(p => `
        <rect x="${W*p}" y="${H*0.23}" width="${W*0.11}" height="${H*0.10}" fill="${colored ? '#c49d70' : '#ffffff'}" stroke="#1e2420" stroke-width="1.0"/>
        <rect x="${W*p}" y="${H*0.67}" width="${W*0.11}" height="${H*0.10}" fill="${colored ? '#c49d70' : '#ffffff'}" stroke="#1e2420" stroke-width="1.0"/>
      `).join('')}
      <rect x="${W*0.15}" y="${H*0.45}" width="${W*0.09}" height="${H*0.11}" fill="${colored ? '#c49d70' : '#ffffff'}" stroke="#1e2420" stroke-width="1.0"/>
      <rect x="${W*0.76}" y="${H*0.45}" width="${W*0.09}" height="${H*0.11}" fill="${colored ? '#c49d70' : '#ffffff'}" stroke="#1e2420" stroke-width="1.0"/>
    `
  },
  {
    id: 'terrace-seating',
    num: 21,
    category: 'fireSeating',
    name: { cs: 'Terasa s posezením', en: 'Terrace w/ Dining' },
    desc: { cs: '3 × 4 m (6–8 osob)', en: '3 × 4 m (6–8 people)' },
    w: 3, h: 4, keepRatio: false,
    renderSvg: (W, H, colored) => `
      <rect x="1.5" y="1.5" width="${W-3}" height="${H-3}" fill="${colored ? '#f0e4d0' : '#ffffff'}" stroke="#1e2420" stroke-width="1.5"/>
      <rect x="${W*0.32}" y="${H*0.24}" width="${W*0.36}" height="${H*0.52}" fill="${colored ? '#d6b286' : '#ffffff'}" stroke="#1e2420" stroke-width="1.4"/>
      ${[0.27, 0.45, 0.62].map(p => `
        <rect x="${W*0.17}" y="${H*p}" width="${W*0.12}" height="${H*0.10}" fill="${colored ? '#c49d70' : '#ffffff'}" stroke="#1e2420" stroke-width="1.0"/>
        <rect x="${W*0.71}" y="${H*p}" width="${W*0.12}" height="${H*0.10}" fill="${colored ? '#c49d70' : '#ffffff'}" stroke="#1e2420" stroke-width="1.0"/>
      `).join('')}
      <rect x="${W*0.42}" y="${H*0.12}" width="${W*0.16}" height="${H*0.09}" fill="${colored ? '#c49d70' : '#ffffff'}" stroke="#1e2420" stroke-width="1.0"/>
      <rect x="${W*0.42}" y="${H*0.79}" width="${W*0.16}" height="${H*0.09}" fill="${colored ? '#c49d70' : '#ffffff'}" stroke="#1e2420" stroke-width="1.0"/>
    `
  },
  {
    id: 'gazebo',
    num: 22,
    category: 'fireSeating',
    name: { cs: 'Altán s posezením', en: 'Gazebo w/ Table' },
    desc: { cs: '3 × 3 m (3–4 osoby)', en: '3 × 3 m (3–4 people)' },
    w: 3, h: 3, keepRatio: false,
    renderSvg: (W, H, colored) => `
      <rect x="1.5" y="1.5" width="${W-3}" height="${H-3}" fill="${colored ? '#efe3cf' : '#ffffff'}" stroke="#1e2420" stroke-width="1.6"/>
      <rect x="4" y="4" width="${W-8}" height="${H-8}" fill="none" stroke="#1e2420" stroke-width="0.9"/>
      <circle cx="${W/2}" cy="${H/2}" r="${Math.min(W,H)*0.17}" fill="${colored ? '#d6b286' : '#ffffff'}" stroke="#1e2420" stroke-width="1.4"/>
      <rect x="${W*0.42}" y="${H*0.16}" width="${W*0.16}" height="${H*0.13}" fill="${colored ? '#c49d70' : '#ffffff'}" stroke="#1e2420" stroke-width="1.0"/>
      <rect x="${W*0.42}" y="${H*0.71}" width="${W*0.16}" height="${H*0.13}" fill="${colored ? '#c49d70' : '#ffffff'}" stroke="#1e2420" stroke-width="1.0"/>
      <rect x="${W*0.16}" y="${H*0.42}" width="${W*0.13}" height="${H*0.16}" fill="${colored ? '#c49d70' : '#ffffff'}" stroke="#1e2420" stroke-width="1.0"/>
      <rect x="${W*0.71}" y="${H*0.42}" width="${W*0.13}" height="${H*0.16}" fill="${colored ? '#c49d70' : '#ffffff'}" stroke="#1e2420" stroke-width="1.0"/>
    `
  },
  {
    id: 'bench',
    num: 13,
    category: 'fireSeating',
    name: { cs: 'Lavička', en: 'Garden Bench' },
    desc: { cs: '1,5 × 0,5 m', en: '1.5 × 0.5 m' },
    w: 1.5, h: 0.5, keepRatio: false,
    renderSvg: (W, H, colored) => `
      <rect x="1" y="1" width="${W-2}" height="${H-2}" fill="${colored ? '#cfa77c' : '#ffffff'}" stroke="#1e2420" stroke-width="1.3"/>
      <line x1="1" y1="${H*0.33}" x2="${W-1}" y2="${H*0.33}" stroke="#1e2420" stroke-width="0.8"/>
      <line x1="1" y1="${H*0.66}" x2="${W-1}" y2="${H*0.66}" stroke="#1e2420" stroke-width="0.8"/>
    `
  },
  {
    id: 'outdoor-kitchen',
    num: 18,
    category: 'fireSeating',
    name: { cs: 'Venkovní kuchyně', en: 'Outdoor Kitchen' },
    desc: { cs: '2 × 1 m', en: '2 × 1 m' },
    w: 2, h: 1, keepRatio: false,
    renderSvg: (W, H, colored) => `
      <rect x="1" y="1" width="${W-2}" height="${H-2}" fill="${colored ? '#e5dfd6' : '#ffffff'}" stroke="#1e2420" stroke-width="1.4"/>
      <rect x="${W*0.08}" y="${H*0.18}" width="${W*0.28}" height="${H*0.64}" fill="${colored ? '#c8d6df' : '#f4f4f4'}" stroke="#1e2420" stroke-width="1.0"/>
      <circle cx="${W*0.22}" cy="${H*0.5}" r="${H*0.10}" fill="#1e2420"/>
      <rect x="${W*0.52}" y="${H*0.16}" width="${W*0.38}" height="${H*0.68}" fill="${colored ? '#52575c' : '#e8e8e8'}" stroke="#1e2420" stroke-width="1.1"/>
      <line x1="${W*0.58}" y1="${H*0.22}" x2="${W*0.58}" y2="${H*0.78}" stroke="${colored ? '#ffffff' : '#1e2420'}" stroke-width="0.8"/>
      <line x1="${W*0.68}" y1="${H*0.22}" x2="${W*0.68}" y2="${H*0.78}" stroke="${colored ? '#ffffff' : '#1e2420'}" stroke-width="0.8"/>
      <line x1="${W*0.78}" y1="${H*0.22}" x2="${W*0.78}" y2="${H*0.78}" stroke="${colored ? '#ffffff' : '#1e2420'}" stroke-width="0.8"/>
    `
  },
  {
    id: 'terrace-wooden',
    num: '21b',
    category: 'fireSeating',
    name: { cs: 'Terasa dřevěná', en: 'Wooden Deck Terrace' },
    desc: { cs: '5 × 3,5 m (natahovací)', en: '5 × 3.5 m (resizable)' },
    w: 5, h: 3.5, keepRatio: false, dynamicScale: true,
    renderSvg: (W, H, colored) => {
      const plankH = 6.5;
      const lines = [];
      const joints = [];
      let row = 0;
      for (let y = 3.5 + plankH; y < H - 3.5; y += plankH) {
        lines.push(`<line x1="3.5" y1="${y.toFixed(1)}" x2="${(W - 3.5).toFixed(1)}" y2="${y.toFixed(1)}" stroke="${colored ? '#8b643c' : '#1e2420'}" stroke-width="0.75" opacity="0.75"/>`);
        // Staggered plank butt-joints for authentic wooden decking look
        const jStep = 34;
        const offset = (row % 2) * (jStep / 2) + 14;
        for (let x = offset; x < W - 8; x += jStep) {
          const yPrev = y - plankH;
          joints.push(`<line x1="${x.toFixed(1)}" y1="${yPrev.toFixed(1)}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${colored ? '#8b643c' : '#1e2420'}" stroke-width="0.7" opacity="0.6"/>`);
        }
        row++;
      }
      return `
        <rect x="1.2" y="1.2" width="${W-2.4}" height="${H-2.4}" fill="${colored ? '#dfbe94' : '#ffffff'}" stroke="#1e2420" stroke-width="1.5"/>
        <rect x="3.5" y="3.5" width="${W-7}" height="${H-7}" fill="${colored ? '#e7cba5' : '#ffffff'}" stroke="${colored ? '#8b643c' : '#1e2420'}" stroke-width="0.9"/>
        ${lines.join('')}
        ${joints.join('')}
      `;
    }
  },

  // ── WATER & POOLS ──
  {
    id: 'swimming-pond',
    num: 8,
    category: 'water',
    name: { cs: 'Koupací jezero s molem', en: 'Swimming Pond w/ Pier' },
    desc: { cs: 'koupací část 3,5 × 6 m', en: 'swim zone 3.5 × 6 m' },
    w: 8, h: 11, keepRatio: false,
    renderSvg: (W, H, colored) => `
      <path d="M ${W*0.48} ${H*0.02} C ${W*0.86} ${H*0.02}, ${W*0.97} ${H*0.30}, ${W*0.95} ${H*0.56} C ${W*0.94} ${H*0.84}, ${W*0.72} ${H*0.98}, ${W*0.48} ${H*0.98} C ${W*0.22} ${H*0.98}, ${W*0.03} ${H*0.76}, ${W*0.04} ${H*0.48} C ${W*0.05} ${H*0.20}, ${W*0.22} ${H*0.02}, ${W*0.48} ${H*0.02} Z" fill="${colored ? '#b9dfcf' : '#ffffff'}" stroke="#1e2420" stroke-width="1.6"/>
      <rect x="${W*0.28}" y="${H*0.25}" width="${W*0.44}" height="${H*0.55}" fill="${colored ? '#8ecae6' : '#f4f8fa'}" stroke="#1e2420" stroke-width="1.3"/>
      <path d="M ${W*0.12} ${H*0.78} L ${W*0.64} ${H*0.78} L ${W*0.64} ${H*0.50} L ${W*0.98} ${H*0.50} L ${W*0.98} ${H*0.90} L ${W*0.12} ${H*0.90} Z" fill="${colored ? '#d8bc96' : '#ffffff'}" stroke="#1e2420" stroke-width="1.5"/>
      <line x1="${W*0.64}" y1="${H*0.58}" x2="${W*0.98}" y2="${H*0.58}" stroke="#1e2420" stroke-width="0.6" opacity="0.45"/>
      <line x1="${W*0.64}" y1="${H*0.66}" x2="${W*0.98}" y2="${H*0.66}" stroke="#1e2420" stroke-width="0.6" opacity="0.45"/>
      <line x1="${W*0.64}" y1="${H*0.74}" x2="${W*0.98}" y2="${H*0.74}" stroke="#1e2420" stroke-width="0.6" opacity="0.45"/>
      <line x1="${W*0.12}" y1="${H*0.84}" x2="${W*0.98}" y2="${H*0.84}" stroke="#1e2420" stroke-width="0.6" opacity="0.45"/>
    `
  },
  {
    id: 'pool-terrace',
    num: 19,
    category: 'water',
    name: { cs: 'Bazén s terasou', en: 'Pool w/ Terrace' },
    desc: { cs: 'vodní plocha 8 × 4 m', en: 'water area 8 × 4 m' },
    w: 5, h: 14, keepRatio: false,
    renderSvg: (W, H, colored) => `
      <rect x="1.5" y="1.5" width="${W-3}" height="${H-3}" fill="${colored ? '#efe3cf' : '#ffffff'}" stroke="#1e2420" stroke-width="1.6"/>
      <rect x="${W*0.10}" y="${H*0.21}" width="${W*0.80}" height="${H*0.57}" fill="${colored ? '#8ecae6' : '#f4f8fa'}" stroke="#1e2420" stroke-width="1.5"/>
      <line x1="${W*0.18}" y1="${H*0.27}" x2="${W*0.82}" y2="${H*0.27}" stroke="#1e2420" stroke-width="0.8" opacity="0.4"/>
      <line x1="${W*0.18}" y1="${H*0.31}" x2="${W*0.82}" y2="${H*0.31}" stroke="#1e2420" stroke-width="0.8" opacity="0.4"/>
      <rect x="${W*0.04}" y="${H*0.80}" width="${W*0.92}" height="${H*0.19}" fill="none" stroke="#1e2420" stroke-width="1.1" stroke-dasharray="4 3"/>
      <rect x="${W*0.38}" y="${H*0.85}" width="${W*0.24}" height="${H*0.09}" fill="${colored ? '#dcdcd7' : '#ffffff'}" stroke="#1e2420" stroke-width="1.1"/>
      <text x="${W*0.50}" y="${H*0.91}" text-anchor="middle" font-size="8" font-family="sans-serif" fill="#1e2420">A</text>
      <text x="${W*0.78}" y="${H*0.94}" text-anchor="middle" font-size="8" font-family="sans-serif" fill="#1e2420">B</text>
    `
  },
  {
    id: 'pool-only',
    num: '19b',
    category: 'water',
    name: { cs: 'Bazén (samostatný)', en: 'Swimming Pool (Water)' },
    desc: { cs: '4 × 8 m', en: '4 × 8 m' },
    w: 4, h: 8, keepRatio: false,
    renderSvg: (W, H, colored) => `
      <rect x="1.5" y="1.5" width="${W-3}" height="${H-3}" fill="${colored ? '#8ecae6' : '#ffffff'}" stroke="#1e2420" stroke-width="1.6"/>
      <rect x="4.5" y="4.5" width="${W-9}" height="${H-9}" fill="none" stroke="#1e2420" stroke-width="0.9"/>
      <line x1="5" y1="14" x2="${W-5}" y2="14" stroke="#1e2420" stroke-width="0.9"/>
      <line x1="5" y1="20" x2="${W-5}" y2="20" stroke="#1e2420" stroke-width="0.9"/>
      <line x1="5" y1="26" x2="${W-5}" y2="26" stroke="#1e2420" stroke-width="0.9"/>
    `
  },

  // ── BEDS & UTILITY ──
  {
    id: 'raised-beds-3',
    num: 3,
    category: 'bedsUtility',
    name: { cs: 'Vyvýšené záhony (3×)', en: 'Raised Beds (3×)' },
    desc: { cs: '5,6 × 3 m (záhony 2 × 1 m)', en: '5.6 × 3 m (beds 2 × 1 m)' },
    w: 5.6, h: 3, keepRatio: false,
    renderSvg: (W, H, colored) => `
      <rect x="1.2" y="1.2" width="${W-2.4}" height="${H-2.4}" fill="${colored ? '#ebe5dc' : '#ffffff'}" stroke="#1e2420" stroke-width="1.4"/>
      ${[0.09, 0.41, 0.73].map(px => `
        <rect x="${W*px}" y="${H*0.16}" width="${W*0.18}" height="${H*0.68}" fill="${colored ? '#c49a6c' : '#f4f4f4'}" stroke="#1e2420" stroke-width="1.3"/>
        <rect x="${W*px + 2.5}" y="${H*0.16 + 2.5}" width="${W*0.18 - 5}" height="${H*0.68 - 5}" fill="${colored ? '#8db580' : '#ffffff'}" stroke="#1e2420" stroke-width="0.9"/>
      `).join('')}
    `
  },
  {
    id: 'raised-beds-4',
    num: 4,
    category: 'bedsUtility',
    name: { cs: 'Vyvýšené záhony (4×)', en: 'Raised Beds (4×)' },
    desc: { cs: '4,8 × 4,8 m (1,5 × 1,5 m)', en: '4.8 × 4.8 m (1.5 × 1.5 m)' },
    w: 4.8, h: 4.8, keepRatio: false,
    renderSvg: (W, H, colored) => `
      <rect x="1.2" y="1.2" width="${W-2.4}" height="${H-2.4}" fill="${colored ? '#ebe5dc' : '#ffffff'}" stroke="#1e2420" stroke-width="1.4"/>
      ${[[0.10, 0.10], [0.58, 0.10], [0.10, 0.58], [0.58, 0.58]].map(([px, py]) => `
        <rect x="${W*px}" y="${H*py}" width="${W*0.32}" height="${H*0.32}" fill="${colored ? '#c49a6c' : '#f4f4f4'}" stroke="#1e2420" stroke-width="1.3"/>
        <rect x="${W*px + 2.6}" y="${H*py + 2.6}" width="${W*0.32 - 5.2}" height="${H*0.32 - 5.2}" fill="${colored ? '#8db580' : '#ffffff'}" stroke="#1e2420" stroke-width="0.9"/>
      `).join('')}
    `
  },
  {
    id: 'vegetable-field',
    num: '4b',
    category: 'bedsUtility',
    name: { cs: 'Pole (zeleninový záhon)', en: 'Garden Field / Crop Rows' },
    desc: { cs: '6 × 4 m (natahovací)', en: '6 × 4 m (resizable)' },
    w: 6, h: 4, keepRatio: false, dynamicScale: true,
    renderSvg: (W, H, colored) => {
      const rowStep = 13;
      const furrows = [];
      const plants = [];
      for (let y = 9; y <= H - 7; y += rowStep) {
        furrows.push(`<line x1="5" y1="${y.toFixed(1)}" x2="${(W - 5).toFixed(1)}" y2="${y.toFixed(1)}" stroke="${colored ? '#7c5d3e' : '#1e2420'}" stroke-width="1.0" stroke-dasharray="6 2.5"/>`);
        furrows.push(`<line x1="5" y1="${(y + 4).toFixed(1)}" x2="${(W - 5).toFixed(1)}" y2="${(y + 4).toFixed(1)}" stroke="${colored ? '#9a7b5a' : '#1e2420'}" stroke-width="0.6" opacity="0.55"/>`);
        for (let x = 11; x <= W - 10; x += 15) {
          plants.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.6" fill="${colored ? '#76a965' : '#ffffff'}" stroke="#1e2420" stroke-width="0.85"/>`);
          plants.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="0.8" fill="#1e2420"/>`);
        }
      }
      return `
        <rect x="1.2" y="1.2" width="${W-2.4}" height="${H-2.4}" rx="2" fill="${colored ? '#d8c3a5' : '#ffffff'}" stroke="#1e2420" stroke-width="1.5"/>
        <rect x="3.5" y="3.5" width="${W-7}" height="${H-7}" fill="${colored ? '#ccb18e' : '#fafafa'}" stroke="${colored ? '#8b6a47' : '#1e2420'}" stroke-width="0.7" stroke-dasharray="3 2"/>
        ${furrows.join('')}
        ${plants.join('')}
      `;
    }
  },
  {
    id: 'perennial-bed',
    num: '4c',
    category: 'bedsUtility',
    name: { cs: 'Trvalkový záhon', en: 'Perennial Flower Bed' },
    desc: { cs: '4 × 2 m (ladění barev)', en: '4 × 2 m (color themes)' },
    w: 4, h: 2, keepRatio: false, dynamicScale: true,
    supportsColorTheme: true,
    defaultColorTheme: 'multicolor',
    renderSvg: (W, H, colored, item) => {
      const themeId = (item && item.colorTheme) || 'multicolor';
      const pal = window.GD_FLOWER_PALETTES.find(p => p.id === themeId) || window.GD_FLOWER_PALETTES[0];
      const clipId = nextClipId('pb');
      const foliage = [];
      const flowers = [];

      // Deterministic pseudo-random helper so flowers never flicker while dragging/resizing
      const hash = (a, b) => {
        const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
        return v - Math.floor(v);
      };

      const stepX = 13.5;
      const stepY = 12.5;
      let row = 0;
      for (let gy = 8; gy <= H - 6; gy += stepY) {
        let col = 0;
        const xOffset = (row % 2) * (stepX * 0.48);
        for (let gx = 8 + xOffset; gx <= W - 6; gx += stepX) {
          const r1 = hash(row + 1, col + 1);
          const r2 = hash(row + 17, col + 31);
          const r3 = hash(row + 43, col + 7);
          const cx = Math.max(6, Math.min(W - 6, gx + (r1 - 0.5) * 4.5));
          const cy = Math.max(6, Math.min(H - 6, gy + (r2 - 0.5) * 4.2));

          // Soft leafy foliage cluster underneath
          const leafR = 4.6 + r3 * 2.4;
          const leafColor = r3 > 0.5 ? '#88b878' : '#a3cc92';
          foliage.push(`<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${leafR.toFixed(1)}" fill="${colored ? leafColor : '#f2f2f2'}" fill-opacity="0.88" stroke="${colored ? '#4f7a46' : '#1e2420'}" stroke-width="0.6" stroke-dasharray="3 1.5"/>`);

          // Multi-petal flower blossom on top
          const petalColor = colored ? pal.petals[Math.floor(r1 * pal.petals.length)] : '#ffffff';
          const centerColor = colored ? pal.centers[Math.floor(r2 * pal.centers.length)] : '#1e2420';
          const petalCount = r3 > 0.35 ? 5 : 6;
          const fRad = 2.0 + r2 * 1.1;
          const pRad = 1.45 + r3 * 0.55;
          const petalStroke = colored ? (petalColor === '#ffffff' ? '#64748b' : '#1e2420') : '#1e2420';
          const rotOffset = r1 * Math.PI;

          for (let k = 0; k < petalCount; k++) {
            const ang = rotOffset + (k / petalCount) * Math.PI * 2;
            const px = cx + Math.cos(ang) * fRad;
            const py = cy + Math.sin(ang) * fRad;
            flowers.push(`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${pRad.toFixed(1)}" fill="${petalColor}" stroke="${petalStroke}" stroke-width="0.45"/>`);
          }
          flowers.push(`<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(pRad * 0.82).toFixed(1)}" fill="${centerColor}" stroke="#1e2420" stroke-width="0.35"/>`);
          col++;
        }
        row++;
      }

      return `
        <defs><clipPath id="${clipId}"><rect x="1.5" y="1.5" width="${W-3}" height="${H-3}" rx="7"/></clipPath></defs>
        <rect x="1.5" y="1.5" width="${W-3}" height="${H-3}" rx="7" fill="${colored ? '#c7d9b7' : '#ffffff'}" stroke="#1e2420" stroke-width="1.4" stroke-dasharray="5 1.5"/>
        <g clip-path="url(#${clipId})">
          ${foliage.join('')}
          ${flowers.join('')}
        </g>
        <rect x="1.5" y="1.5" width="${W-3}" height="${H-3}" rx="7" fill="none" stroke="#1e2420" stroke-width="1.3"/>
      `;
    }
  },
  {
    id: 'woodshed-3',
    num: 7,
    category: 'bedsUtility',
    name: { cs: 'Dřevník (3 m)', en: 'Woodshed (3 m)' },
    desc: { cs: '3 × 0,7 m', en: '3 × 0.7 m' },
    w: 3, h: 0.7, keepRatio: false,
    renderSvg: (W, H, colored) => `
      <rect x="1" y="1" width="${W-2}" height="${H-2}" fill="${colored ? '#cfa67a' : '#ffffff'}" stroke="#1e2420" stroke-width="1.4"/>
      <line x1="${W*0.33}" y1="1" x2="${W*0.33}" y2="${H-1}" stroke="#1e2420" stroke-width="0.8"/>
      <line x1="${W*0.66}" y1="1" x2="${W*0.66}" y2="${H-1}" stroke="#1e2420" stroke-width="0.8"/>
    `
  },
  {
    id: 'woodshed-5',
    num: '7b',
    category: 'bedsUtility',
    name: { cs: 'Dřevník (5 m)', en: 'Woodshed (5 m)' },
    desc: { cs: '5 × 0,7 m', en: '5 × 0.7 m' },
    w: 5, h: 0.7, keepRatio: false,
    renderSvg: (W, H, colored) => `
      <rect x="1" y="1" width="${W-2}" height="${H-2}" fill="${colored ? '#cfa67a' : '#ffffff'}" stroke="#1e2420" stroke-width="1.4"/>
      ${[0.2, 0.4, 0.6, 0.8].map(p => `<line x1="${W*p}" y1="1" x2="${W*p}" y2="${H-1}" stroke="#1e2420" stroke-width="0.8"/>`).join('')}
    `
  },
  {
    id: 'shed',
    num: 14,
    category: 'bedsUtility',
    name: { cs: 'Kůlna', en: 'Garden Shed' },
    desc: { cs: '4 × 2 m', en: '4 × 2 m' },
    w: 4, h: 2, keepRatio: false,
    renderSvg: (W, H, colored) => `
      <rect x="1.2" y="1.2" width="${W-2.4}" height="${H-2.4}" fill="${colored ? '#d8c3a5' : '#ffffff'}" stroke="#1e2420" stroke-width="1.6"/>
      <line x1="1.2" y1="${H/2}" x2="${W-1.2}" y2="${H/2}" stroke="#1e2420" stroke-width="0.9" stroke-dasharray="3 2"/>
      <line x1="${W*0.42}" y1="${H-1.2}" x2="${W*0.58}" y2="${H-1.2}" stroke="${colored ? '#8b5a2b' : '#1e2420'}" stroke-width="2.8"/>
    `
  },
  {
    id: 'greenhouse',
    num: 15,
    category: 'bedsUtility',
    name: { cs: 'Skleník', en: 'Greenhouse' },
    desc: { cs: '4 × 2 m', en: '4 × 2 m' },
    w: 4, h: 2, keepRatio: false,
    renderSvg: (W, H, colored) => `
      <rect x="1.2" y="1.2" width="${W-2.4}" height="${H-2.4}" fill="${colored ? '#dff2ec' : '#ffffff'}" stroke="#1e2420" stroke-width="1.5"/>
      <line x1="1.2" y1="${H/2}" x2="${W-1.2}" y2="${H/2}" stroke="#1e2420" stroke-width="1.0"/>
      ${[0.25, 0.5, 0.75].map(p => `<line x1="${W*p}" y1="1.2" x2="${W*p}" y2="${H-1.2}" stroke="#1e2420" stroke-width="0.8"/>`).join('')}
    `
  },
  {
    id: 'composter-2',
    num: 16,
    category: 'bedsUtility',
    name: { cs: 'Dvoukomorový kompostér', en: '2-Chamber Composter' },
    desc: { cs: '2 × 1 m', en: '2 × 1 m' },
    w: 2, h: 1, keepRatio: false,
    renderSvg: (W, H, colored) => `
      <rect x="1" y="1" width="${W-2}" height="${H-2}" fill="${colored ? '#b59e7d' : '#ffffff'}" stroke="#1e2420" stroke-width="1.4"/>
      <line x1="${W/2}" y1="1" x2="${W/2}" y2="${H-1}" stroke="#1e2420" stroke-width="1.2"/>
    `
  },
  {
    id: 'composter-3',
    num: 17,
    category: 'bedsUtility',
    name: { cs: 'Tříkomorový kompostér', en: '3-Chamber Composter' },
    desc: { cs: '3 × 1 m', en: '3 × 1 m' },
    w: 3, h: 1, keepRatio: false,
    renderSvg: (W, H, colored) => `
      <rect x="1" y="1" width="${W-2}" height="${H-2}" fill="${colored ? '#b59e7d' : '#ffffff'}" stroke="#1e2420" stroke-width="1.4"/>
      <line x1="${W/3}" y1="1" x2="${W/3}" y2="${H-1}" stroke="#1e2420" stroke-width="1.2"/>
      <line x1="${W*2/3}" y1="1" x2="${W*2/3}" y2="${H-1}" stroke="#1e2420" stroke-width="1.2"/>
    `
  },

  // ── PARKING ──
  {
    id: 'carport-straight',
    num: 6,
    category: 'parking',
    name: { cs: 'Carport kolmý', en: 'Carport (Straight)' },
    desc: { cs: '5 × 2,5 m', en: '5 × 2.5 m' },
    w: 5, h: 2.5, keepRatio: false,
    renderSvg: (W, H, colored) => `
      <rect x="1.2" y="1.2" width="${W-2.4}" height="${H-2.4}" fill="${colored ? '#e2e4e6' : '#ffffff'}" stroke="#1e2420" stroke-width="1.4"/>
      <rect x="${W*0.07}" y="${H*0.14}" width="${W*0.86}" height="${H*0.72}" rx="${H*0.18}" fill="${colored ? '#cbd5e1' : '#ffffff'}" stroke="#1e2420" stroke-width="1.3"/>
      <rect x="${W*0.26}" y="${H*0.22}" width="${W*0.42}" height="${H*0.56}" rx="${H*0.08}" fill="${colored ? '#f8fafc' : '#ffffff'}" stroke="#1e2420" stroke-width="1.0"/>
      <line x1="${W*0.36}" y1="${H*0.22}" x2="${W*0.36}" y2="${H*0.78}" stroke="#1e2420" stroke-width="0.9"/>
      <line x1="${W*0.58}" y1="${H*0.22}" x2="${W*0.58}" y2="${H*0.78}" stroke="#1e2420" stroke-width="0.9"/>
      <circle cx="${W*0.85}" cy="${H*0.50}" r="${H*0.05}" fill="none" stroke="#1e2420" stroke-width="0.9"/>
    `
  },
  {
    id: 'carport-angled',
    num: 5,
    category: 'parking',
    name: { cs: 'Carport šikmý (60°)', en: 'Carport (Angled 60°)' },
    desc: { cs: '6,5 × 2,5 m', en: '6.5 × 2.5 m' },
    w: 6.5, h: 2.5, keepRatio: false,
    renderSvg: (W, H, colored) => `
      <polygon points="${W*0.22},1.5 ${W-1.5},1.5 ${W*0.78},${H-1.5} 1.5,${H-1.5}" fill="${colored ? '#e2e4e6' : '#ffffff'}" stroke="#1e2420" stroke-width="1.4"/>
      <g transform="translate(${W*0.14}, ${H*0.14})">
        <rect x="0" y="0" width="${W*0.72}" height="${H*0.72}" rx="${H*0.18}" fill="${colored ? '#cbd5e1' : '#ffffff'}" stroke="#1e2420" stroke-width="1.2"/>
        <rect x="${W*0.16}" y="${H*0.08}" width="${W*0.36}" height="${H*0.56}" rx="${H*0.07}" fill="${colored ? '#f8fafc' : '#ffffff'}" stroke="#1e2420" stroke-width="1.0"/>
      </g>
    `
  },

  // ── KIDS & PLAY ──
  {
    id: 'rope-climber',
    num: 9,
    category: 'kids',
    name: { cs: 'Lanová průlezka na kůlech', en: 'Rope Climbing Frame' },
    desc: { cs: '3,2 × 2,8 m', en: '3.2 × 2.8 m' },
    w: 3.2, h: 2.8, keepRatio: true,
    renderSvg: (W, H, colored) => `
      <polygon points="${W*0.58},${H*0.08} ${W*0.92},${H*0.90} ${W*0.08},${H*0.90}" fill="${colored ? '#f5ecd7' : 'none'}" fill-opacity="0.55" stroke="#1e2420" stroke-width="1.3"/>
      <line x1="${W*0.58}" y1="${H*0.08}" x2="${W*0.50}" y2="${H*0.90}" stroke="#1e2420" stroke-width="0.7" stroke-dasharray="3 2"/>
      <circle cx="${W*0.58}" cy="${H*0.08}" r="3.2" fill="${colored ? '#a67c52' : '#ffffff'}" stroke="#1e2420" stroke-width="1.3"/>
      <circle cx="${W*0.92}" cy="${H*0.90}" r="3.2" fill="${colored ? '#a67c52' : '#ffffff'}" stroke="#1e2420" stroke-width="1.3"/>
      <circle cx="${W*0.08}" cy="${H*0.90}" r="3.2" fill="${colored ? '#a67c52' : '#ffffff'}" stroke="#1e2420" stroke-width="1.3"/>
    `
  },
  {
    id: 'playground-swing-slide',
    num: '9b',
    category: 'kids',
    name: { cs: 'Hřiště (houpačka + klouzačka)', en: 'Playground (Swing & Slide)' },
    desc: { cs: '5 × 3,5 m', en: '5 × 3.5 m' },
    w: 5, h: 3.5, keepRatio: false,
    renderSvg: (W, H, colored) => `
      <rect x="1.5" y="1.5" width="${W-3}" height="${H-3}" rx="6" fill="${colored ? '#f5edd8' : '#ffffff'}" fill-opacity="0.7" stroke="#1e2420" stroke-width="1.0" stroke-dasharray="5 3"/>
      <!-- Ladder on left of tower -->
      <line x1="${W*0.06}" y1="${H*0.24}" x2="${W*0.16}" y2="${H*0.24}" stroke="#1e2420" stroke-width="1.2"/>
      <line x1="${W*0.06}" y1="${H*0.42}" x2="${W*0.16}" y2="${H*0.42}" stroke="#1e2420" stroke-width="1.2"/>
      <line x1="${W*0.09}" y1="${H*0.24}" x2="${W*0.09}" y2="${H*0.42}" stroke="#1e2420" stroke-width="1.0"/>
      <line x1="${W*0.125}" y1="${H*0.24}" x2="${W*0.125}" y2="${H*0.42}" stroke="#1e2420" stroke-width="1.0"/>
      <!-- Play tower with pitched roof -->
      <rect x="${W*0.16}" y="${H*0.16}" width="${W*0.24}" height="${H*0.36}" fill="${colored ? '#d4a978' : '#ffffff'}" stroke="#1e2420" stroke-width="1.5"/>
      <line x1="${W*0.16}" y1="${H*0.16}" x2="${W*0.40}" y2="${H*0.52}" stroke="#1e2420" stroke-width="0.9"/>
      <line x1="${W*0.40}" y1="${H*0.16}" x2="${W*0.16}" y2="${H*0.52}" stroke="#1e2420" stroke-width="0.9"/>
      <!-- Slide chute extending down -->
      <path d="M ${W*0.22} ${H*0.52} L ${W*0.22} ${H*0.86} Q ${W*0.28} ${H*0.92} ${W*0.34} ${H*0.86} L ${W*0.34} ${H*0.52} Z" fill="${colored ? '#e78a6b' : '#f2f2f2'}" stroke="#1e2420" stroke-width="1.4"/>
      <line x1="${W*0.25}" y1="${H*0.55}" x2="${W*0.25}" y2="${H*0.84}" stroke="#1e2420" stroke-width="0.7" opacity="0.55"/>
      <line x1="${W*0.31}" y1="${H*0.55}" x2="${W*0.31}" y2="${H*0.84}" stroke="#1e2420" stroke-width="0.7" opacity="0.55"/>
      <!-- Swing crossbeam + A-frame legs -->
      <line x1="${W*0.40}" y1="${H*0.34}" x2="${W*0.92}" y2="${H*0.34}" stroke="#1e2420" stroke-width="2.4" stroke-linecap="round"/>
      <line x1="${W*0.90}" y1="${H*0.14}" x2="${W*0.90}" y2="${H*0.54}" stroke="#1e2420" stroke-width="1.6"/>
      <circle cx="${W*0.90}" cy="${H*0.14}" r="2.2" fill="${colored ? '#8b5a2b' : '#1e2420'}"/>
      <circle cx="${W*0.90}" cy="${H*0.54}" r="2.2" fill="${colored ? '#8b5a2b' : '#1e2420'}"/>
      <!-- Two hanging swing seats + swing arcs -->
      <rect x="${W*0.50}" y="${H*0.27}" width="${W*0.12}" height="${H*0.14}" rx="1.5" fill="${colored ? '#72a8c9' : '#ffffff'}" stroke="#1e2420" stroke-width="1.2"/>
      <rect x="${W*0.70}" y="${H*0.27}" width="${W*0.12}" height="${H*0.14}" rx="1.5" fill="${colored ? '#72a8c9' : '#ffffff'}" stroke="#1e2420" stroke-width="1.2"/>
      <line x1="${W*0.56}" y1="${H*0.45}" x2="${W*0.56}" y2="${H*0.72}" stroke="#1e2420" stroke-width="0.8" stroke-dasharray="3 2.5" opacity="0.6"/>
      <line x1="${W*0.76}" y1="${H*0.45}" x2="${W*0.76}" y2="${H*0.72}" stroke="#1e2420" stroke-width="0.8" stroke-dasharray="3 2.5" opacity="0.6"/>
    `
  },
  {
    id: 'round-sandbox',
    num: 10,
    category: 'kids',
    name: { cs: 'Kruhové pískoviště', en: 'Round Sandbox' },
    desc: { cs: 'průměr 3 m', en: 'diameter 3 m' },
    w: 3, h: 3, keepRatio: true,
    renderSvg: (W, H, colored) => {
      const cx = W/2, cy = H/2, r = Math.min(W, H)/2 - 3;
      const dots = Array.from({ length: 24 }, (_, i) => {
        const a = (i / 24) * Math.PI * 2;
        return `<circle cx="${(cx + Math.cos(a)*r).toFixed(1)}" cy="${(cy + Math.sin(a)*r).toFixed(1)}" r="2.1" fill="${colored ? '#c79c6d' : '#ffffff'}" stroke="#1e2420" stroke-width="0.9"/>`;
      }).join('');
      return `
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="${colored ? '#f4e3b8' : '#ffffff'}" stroke="#1e2420" stroke-width="1.2"/>
        ${dots}
      `;
    }
  },
  {
    id: 'willow-dome',
    num: 11,
    category: 'kids',
    name: { cs: 'Vrbová stavba', en: 'Willow Dome' },
    desc: { cs: 'průměr 2 m', en: 'diameter 2 m' },
    w: 2, h: 2, keepRatio: true,
    renderSvg: (W, H, colored) => {
      const cx = W/2, cy = H/2, r = Math.min(W, H)/2 - 1.5;
      const rays = Array.from({ length: 14 }, (_, i) => {
        const a = (i / 14) * Math.PI * 2;
        return `<line x1="${cx}" y1="${cy*0.72}" x2="${(cx + Math.cos(a)*r).toFixed(1)}" y2="${(cy + Math.sin(a)*r).toFixed(1)}" stroke="#1e2420" stroke-width="0.8"/>`;
      }).join('');
      return `
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="${colored ? '#c7dfb8' : '#ffffff'}" stroke="#1e2420" stroke-width="1.4"/>
        ${rays}
      `;
    }
  },
  {
    id: 'square-sandbox',
    num: 12,
    category: 'kids',
    name: { cs: 'Čtvercové pískoviště', en: 'Square Sandbox' },
    desc: { cs: '3 × 3 m', en: '3 × 3 m' },
    w: 3, h: 3, keepRatio: false,
    renderSvg: (W, H, colored) => `
      <rect x="1.2" y="1.2" width="${W-2.4}" height="${H-2.4}" fill="${colored ? '#c79c6d' : '#ffffff'}" stroke="#1e2420" stroke-width="1.4"/>
      <rect x="4.5" y="4.5" width="${W-9}" height="${H-9}" fill="${colored ? '#f4e3b8' : '#ffffff'}" stroke="#1e2420" stroke-width="1.1"/>
    `
  },

  // ── TREES & SHRUBS ──
  {
    id: 'tree-deciduous-large',
    num: 23,
    category: 'trees',
    name: { cs: 'Strom listnatý velký', en: 'Large Deciduous Tree' },
    desc: { cs: 'průměr koruny 4 m', en: 'canopy Ø 4 m' },
    w: 4, h: 4, keepRatio: true,
    renderSvg: (W, H, colored) => {
      const cx = W/2, cy = H/2, r = Math.min(W, H)/2 - 2;
      return `
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="${colored ? '#a8cfa0' : '#ffffff'}" fill-opacity="${colored ? '0.78' : '0.88'}" stroke="#1e2420" stroke-width="1.5"/>
        <circle cx="${cx}" cy="${cy}" r="${r*0.86}" fill="none" stroke="${colored ? '#6a9662' : '#1e2420'}" stroke-width="0.7" stroke-dasharray="6 4" opacity="0.65"/>
        <line x1="${cx}" y1="${cy}" x2="${cx + r*0.82}" y2="${cy - r*0.32}" stroke="#1e2420" stroke-width="1.1"/>
        <line x1="${cx}" y1="${cy}" x2="${cx - r*0.76}" y2="${cy + r*0.42}" stroke="#1e2420" stroke-width="1.1"/>
        <line x1="${cx}" y1="${cy}" x2="${cx + r*0.18}" y2="${cy + r*0.85}" stroke="#1e2420" stroke-width="1.1"/>
        <line x1="${cx}" y1="${cy}" x2="${cx - r*0.26}" y2="${cy + r*0.78}" stroke="#1e2420" stroke-width="0.9"/>
        <circle cx="${cx}" cy="${cy}" r="2.2" fill="#1e2420"/>
      `;
    }
  },
  {
    id: 'tree-deciduous-small',
    num: 24,
    category: 'trees',
    name: { cs: 'Strom listnatý malý', en: 'Small Deciduous Tree' },
    desc: { cs: 'průměr koruny 2 m', en: 'canopy Ø 2 m' },
    w: 2, h: 2, keepRatio: true,
    renderSvg: (W, H, colored) => {
      const cx = W/2, cy = H/2, r = Math.min(W, H)/2 - 1.5;
      return `
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="${colored ? '#bedcb4' : '#ffffff'}" fill-opacity="${colored ? '0.8' : '0.9'}" stroke="#1e2420" stroke-width="1.4"/>
        <line x1="${cx}" y1="${cy}" x2="${cx + r*0.80}" y2="${cy - r*0.30}" stroke="#1e2420" stroke-width="1.0"/>
        <line x1="${cx}" y1="${cy}" x2="${cx - r*0.70}" y2="${cy + r*0.45}" stroke="#1e2420" stroke-width="1.0"/>
        <line x1="${cx}" y1="${cy}" x2="${cx + r*0.15}" y2="${cy + r*0.80}" stroke="#1e2420" stroke-width="1.0"/>
        <circle cx="${cx}" cy="${cy}" r="1.8" fill="#1e2420"/>
      `;
    }
  },
  {
    id: 'tree-conifer-large',
    num: 25,
    category: 'trees',
    name: { cs: 'Strom jehličnatý velký', en: 'Large Conifer Tree' },
    desc: { cs: 'průměr koruny 4 m', en: 'canopy Ø 4 m' },
    w: 4, h: 4, keepRatio: true,
    renderSvg: (W, H, colored) => {
      const cx = W/2, cy = H/2, r = Math.min(W, H)/2 - 2;
      const pts = [];
      const rays = [];
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
        const aMid = a + Math.PI / 8;
        pts.push(`${(cx + Math.cos(a)*r).toFixed(1)},${(cy + Math.sin(a)*r).toFixed(1)}`);
        pts.push(`${(cx + Math.cos(aMid)*r*0.74).toFixed(1)},${(cy + Math.sin(aMid)*r*0.74).toFixed(1)}`);
        rays.push(`<line x1="${cx}" y1="${cy}" x2="${(cx + Math.cos(a)*r*0.92).toFixed(1)}" y2="${(cy + Math.sin(a)*r*0.92).toFixed(1)}" stroke="#1e2420" stroke-width="0.9"/>`);
      }
      return `
        <polygon points="${pts.join(' ')}" fill="${colored ? '#7ea882' : '#ffffff'}" fill-opacity="${colored ? '0.82' : '0.9'}" stroke="#1e2420" stroke-width="1.4"/>
        ${rays.join('')}
        <circle cx="${cx}" cy="${cy}" r="2.2" fill="#1e2420"/>
      `;
    }
  },
  {
    id: 'shrub-round',
    num: 26,
    category: 'trees',
    name: { cs: 'Keř listnatý kulatý', en: 'Round Shrub' },
    desc: { cs: 'průměr 1 m', en: 'diameter 1 m' },
    w: 1, h: 1, keepRatio: true,
    renderSvg: (W, H, colored) => {
      const cx = W/2, cy = H/2, r = Math.min(W, H)/2 - 1.2;
      return `
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="${colored ? '#c6e0b8' : '#ffffff'}" fill-opacity="${colored ? '0.85' : '0.92'}" stroke="#1e2420" stroke-width="1.3" stroke-dasharray="4 1.5"/>
        <circle cx="${cx}" cy="${cy}" r="1.4" fill="#1e2420"/>
      `;
    }
  },

  // ── FENCES, WALLS & PATHS (JAK ZAKRESLOVAT #1–3, #6–7 + ROUTES) ──
  {
    id: 'wall-concrete',
    num: 'Z1a',
    category: 'fencesPaths',
    name: { cs: 'Betonová stěna', en: 'Concrete Wall' },
    desc: { cs: '5 × 0,4 m (natahovací)', en: '5 × 0.4 m (resizable)' },
    w: 5, h: 0.4, keepRatio: false, dynamicScale: true,
    renderSvg: (W, H, colored) => {
      const step = 6;
      const lines = [];
      for (let x = -H; x < W + H; x += step) {
        lines.push(`<line x1="${x.toFixed(1)}" y1="${H}" x2="${(x + H).toFixed(1)}" y2="0" stroke="#1e2420" stroke-width="0.95"/>`);
      }
      const clipId = nextClipId('wc');
      return `
        <defs><clipPath id="${clipId}"><rect x="1" y="1" width="${W-2}" height="${H-2}"/></clipPath></defs>
        <rect x="1" y="1" width="${W-2}" height="${H-2}" fill="${colored ? '#d8d6cf' : '#ffffff'}" stroke="#1e2420" stroke-width="1.4"/>
        <g clip-path="url(#${clipId})">${lines.join('')}</g>
        <rect x="1" y="1" width="${W-2}" height="${H-2}" fill="none" stroke="#1e2420" stroke-width="1.4"/>
      `;
    }
  },
  {
    id: 'wall-stone',
    num: 'Z1b',
    category: 'fencesPaths',
    name: { cs: 'Kamenná stěna', en: 'Stone Wall' },
    desc: { cs: '5 × 0,5 m (natahovací)', en: '5 × 0.5 m (resizable)' },
    w: 5, h: 0.5, keepRatio: false, dynamicScale: true,
    renderSvg: (W, H, colored) => {
      const stones = [];
      const rowH = Math.max(4, (H - 3) / 2);
      const count = Math.max(2, Math.round(W / 12));
      const sw = (W - 3) / count;
      for (let r = 0; r < 2; r++) {
        for (let i = 0; i < count; i++) {
          const offset = (r % 2) * (sw * 0.4);
          const sx = 1.5 + i * sw - offset;
          const sy = 1.5 + r * rowH;
          const rw = sw - 1.5;
          const rh = rowH - 1.2;
          if (sx + rw > 1 && sx < W - 1) {
            const xClamped = Math.max(1.5, sx);
            const wClamped = Math.min(W - 1.5, sx + rw) - xClamped;
            if (wClamped > 2) {
              stones.push(`<rect x="${xClamped.toFixed(1)}" y="${sy.toFixed(1)}" width="${wClamped.toFixed(1)}" height="${rh.toFixed(1)}" rx="2.2" fill="${colored ? ((i + r) % 2 ? '#cec8bc' : '#dfd9ce') : '#ffffff'}" stroke="#1e2420" stroke-width="1.0"/>`);
            }
          }
        }
      }
      return `
        <rect x="1" y="1" width="${W-2}" height="${H-2}" fill="${colored ? '#b8b2a6' : '#f4f4f4'}" stroke="#1e2420" stroke-width="1.4"/>
        ${stones.join('')}
      `;
    }
  },
  {
    id: 'fence-wire',
    num: 'Z2',
    category: 'fencesPaths',
    name: { cs: 'Drátěný plot', en: 'Wire Fence' },
    desc: { cs: '5 × 0,4 m (natahovací)', en: '5 × 0.4 m (resizable)' },
    w: 5, h: 0.4, keepRatio: false, dynamicScale: true,
    renderSvg: (W, H, colored) => {
      const cy = H / 2;
      const s = Math.min(4.2, H * 0.34);
      const step = 11;
      const count = Math.max(2, Math.floor((W - 6) / step));
      const xs = [];
      for (let i = 0; i <= count; i++) {
        const x = 3 + (i / count) * (W - 6);
        xs.push(`<line x1="${(x - s).toFixed(1)}" y1="${(cy - s).toFixed(1)}" x2="${(x + s).toFixed(1)}" y2="${(cy + s).toFixed(1)}" stroke="${colored ? '#334155' : '#1e2420'}" stroke-width="1.3"/>`);
        xs.push(`<line x1="${(x - s).toFixed(1)}" y1="${(cy + s).toFixed(1)}" x2="${(x + s).toFixed(1)}" y2="${(cy - s).toFixed(1)}" stroke="${colored ? '#334155' : '#1e2420'}" stroke-width="1.3"/>`);
      }
      return `
        <line x1="2" y1="${cy}" x2="${W-2}" y2="${cy}" stroke="${colored ? '#475569' : '#1e2420'}" stroke-width="1.3"/>
        ${xs.join('')}
      `;
    }
  },
  {
    id: 'fence-front',
    num: 'Z3',
    category: 'fencesPaths',
    name: { cs: 'Frontální čelní plot', en: 'Front Fence (Posts)' },
    desc: { cs: '5 × 0,5 m (natahovací)', en: '5 × 0.5 m (resizable)' },
    w: 5, h: 0.5, keepRatio: false, dynamicScale: true,
    renderSvg: (W, H, colored) => {
      const cy = H / 2;
      const ps = Math.min(6.4, H * 0.58);
      const count = Math.max(2, Math.round(W / 24));
      const posts = [];
      for (let i = 0; i <= count; i++) {
        const x = 4 + (i / count) * (W - 8);
        posts.push(`<rect x="${(x - ps/2).toFixed(1)}" y="${(cy - ps/2).toFixed(1)}" width="${ps.toFixed(1)}" height="${ps.toFixed(1)}" fill="${colored ? '#e2e8f0' : '#ffffff'}" stroke="#1e2420" stroke-width="1.3"/>`);
      }
      return `
        <line x1="3" y1="${cy}" x2="${W-3}" y2="${cy}" stroke="#1e2420" stroke-width="1.5"/>
        ${posts.join('')}
      `;
    }
  },
  {
    id: 'hedge-trimmed',
    num: 'Z6',
    category: 'fencesPaths',
    name: { cs: 'Stříhaný živý plot', en: 'Trimmed Hedge' },
    desc: { cs: '5 × 0,8 m (natahovací)', en: '5 × 0.8 m (resizable)' },
    w: 5, h: 0.8, keepRatio: false, dynamicScale: true,
    renderSvg: (W, H, colored) => {
      // Slightly organic architectural box outline + leaf texture ticks
      const ticks = [];
      const count = Math.max(3, Math.floor(W / 14));
      for (let i = 0; i < count; i++) {
        const x = 7 + i * ((W - 14) / Math.max(1, count - 1));
        const y = (i % 2 === 0) ? H * 0.36 : H * 0.64;
        ticks.push(`<path d="M ${(x-3).toFixed(1)} ${y.toFixed(1)} q 3 -2.2 6 0" fill="none" stroke="${colored ? '#2f5d46' : '#1e2420'}" stroke-width="0.9"/>`);
      }
      return `
        <rect x="1.5" y="1.5" width="${W-3}" height="${H-3}" rx="2" fill="${colored ? '#9cc48e' : '#ffffff'}" stroke="#1e2420" stroke-width="1.3" stroke-dasharray="5 1.2 3 1"/>
        ${ticks.join('')}
      `;
    }
  },
  {
    id: 'hedge-wild',
    num: 'Z7',
    category: 'fencesPaths',
    name: { cs: 'Volně rostoucí živý plot', en: 'Natural Hedge' },
    desc: { cs: '6 × 1,5 m (natahovací)', en: '6 × 1.5 m (resizable)' },
    w: 6, h: 1.5, keepRatio: false, dynamicScale: true,
    renderSvg: (W, H, colored) => {
      const r = Math.min(H * 0.42, 13);
      const count = Math.max(3, Math.ceil((W - r * 2) / (r * 1.15)) + 1);
      const blobs = [];
      for (let i = 0; i < count; i++) {
        const cx = r + 1.5 + (i / Math.max(1, count - 1)) * Math.max(1, W - r * 2 - 3);
        const cy = H / 2 + ((i % 2 === 0 ? -1 : 1) * (H * 0.08));
        const ri = r * (i % 3 === 0 ? 1.04 : 0.9);
        blobs.push(`<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${ri.toFixed(1)}" fill="${colored ? '#a8cfa0' : '#ffffff'}" stroke="#1e2420" stroke-width="1.3"/>`);
      }
      return `
        ${blobs.join('')}
        <rect x="${r}" y="${H*0.26}" width="${Math.max(2, W - r*2)}" height="${H*0.48}" fill="${colored ? '#a8cfa0' : '#ffffff'}" stroke="none"/>
      `;
    }
  },
  {
    id: 'path-straight',
    num: 'C1',
    category: 'fencesPaths',
    name: { cs: 'Cesta rovná (dlažba)', en: 'Straight Walkway' },
    desc: { cs: '5 × 1,2 m (natahovací)', en: '5 × 1.2 m (resizable)' },
    w: 5, h: 1.2, keepRatio: false, dynamicScale: true,
    renderSvg: (W, H, colored) => {
      const joints = [];
      const step = 12;
      for (let x = step; x < W - 2; x += step) {
        joints.push(`<line x1="${x}" y1="1.5" x2="${x}" y2="${H-1.5}" stroke="${colored ? '#9a8468' : '#1e2420'}" stroke-width="0.7" opacity="0.65"/>`);
      }
      return `
        <rect x="1.2" y="1.2" width="${W-2.4}" height="${H-2.4}" fill="${colored ? '#e5d8c3' : '#f8f8f8'}" stroke="#1e2420" stroke-width="1.3"/>
        <line x1="1.2" y1="${H/2}" x2="${W-1.2}" y2="${H/2}" stroke="${colored ? '#9a8468' : '#1e2420'}" stroke-width="0.7" opacity="0.5"/>
        ${joints.join('')}
      `;
    }
  },
  {
    id: 'path-stepping',
    num: 'C2',
    category: 'fencesPaths',
    name: { cs: 'Šlapáky (zahradní cesta)', en: 'Stepping Stones Path' },
    desc: { cs: '5 × 1 m (natahovací)', en: '5 × 1 m (resizable)' },
    w: 5, h: 1, keepRatio: false, dynamicScale: true,
    renderSvg: (W, H, colored) => {
      const count = Math.max(2, Math.round(W / 15));
      const stones = [];
      for (let i = 0; i < count; i++) {
        const cx = 8 + (i / Math.max(1, count - 1)) * Math.max(1, W - 16);
        const cy = H / 2 + (i % 2 === 0 ? -H * 0.1 : H * 0.1);
        const rx = Math.min(5.5, (W / count) * 0.36);
        const ry = Math.min(H * 0.34, 6.2);
        stones.push(`<ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="${colored ? '#d7cec0' : '#ffffff'}" stroke="#1e2420" stroke-width="1.2"/>`);
      }
      return stones.join('');
    }
  },
  {
    id: 'path-corner',
    num: 'C3',
    category: 'fencesPaths',
    name: { cs: 'Zatáčka cesty (90°)', en: 'Path Corner (90°)' },
    desc: { cs: '3 × 3 m', en: '3 × 3 m' },
    w: 3, h: 3, keepRatio: false,
    renderSvg: (W, H, colored) => `
      <path d="M 1.5 ${H*0.60} L ${W*0.60} ${H*0.60} L ${W*0.60} 1.5 L ${W-1.5} 1.5 L ${W-1.5} ${H-1.5} L 1.5 ${H-1.5} Z" fill="${colored ? '#e5d8c3' : '#f8f8f8'}" stroke="#1e2420" stroke-width="1.4"/>
      <path d="M 1.5 ${H*0.80} L ${W*0.80} ${H*0.80} L ${W*0.80} 1.5" fill="none" stroke="${colored ? '#9a8468' : '#1e2420'}" stroke-width="0.8" stroke-dasharray="4 3"/>
    `
  },
  {
    id: 'path-terrace-deck',
    num: 'C4',
    category: 'fencesPaths',
    name: { cs: 'Terasová cestička (dřevěná)', en: 'Wooden Deck Walkway' },
    desc: { cs: '5 × 1,2 m (natahovací)', en: '5 × 1.2 m (resizable)' },
    w: 5, h: 1.2, keepRatio: false, dynamicScale: true,
    renderSvg: (W, H, colored) => {
      const slatStep = 5.5;
      const slats = [];
      for (let x = slatStep; x < W - 2; x += slatStep) {
        slats.push(`<line x1="${x.toFixed(1)}" y1="1.5" x2="${x.toFixed(1)}" y2="${(H - 1.5).toFixed(1)}" stroke="${colored ? '#8b643c' : '#1e2420'}" stroke-width="0.85" opacity="0.8"/>`);
      }
      return `
        <rect x="1.2" y="1.2" width="${W-2.4}" height="${H-2.4}" fill="${colored ? '#e4c59e' : '#ffffff'}" stroke="#1e2420" stroke-width="1.4"/>
        ${slats.join('')}
        <line x1="1.5" y1="3.4" x2="${(W - 1.5).toFixed(1)}" y2="3.4" stroke="${colored ? '#7a542f' : '#1e2420'}" stroke-width="0.7" stroke-dasharray="2 3.5" opacity="0.65"/>
        <line x1="1.5" y1="${(H - 3.4).toFixed(1)}" x2="${(W - 1.5).toFixed(1)}" y2="${(H - 3.4).toFixed(1)}" stroke="${colored ? '#7a542f' : '#1e2420'}" stroke-width="0.7" stroke-dasharray="2 3.5" opacity="0.65"/>
      `;
    }
  },

  // ── SITE ANALYSIS / MICROCLIMATE ZONES (custom color + default 50% opacity) ──
  {
    id: 'zone-wind',
    num: 'A1',
    category: 'siteAnalysis',
    name: { cs: 'Vítr (směr větru)', en: 'Wind Direction' },
    desc: { cs: '5 × 3 m (otočný, šipky)', en: '5 × 3 m (rotatable arrows)' },
    w: 5, h: 3, keepRatio: false, dynamicScale: true,
    supportsCustomColor: true,
    defaultColor: '#0284c7',
    defaultOpacity: 0.5,
    renderSvg: (W, H, colored, item) => {
      const col = colored ? ((item && item.customColor) || '#0284c7') : '#1e2420';
      const fillBg = colored ? col : '#e2e8f0';
      const clipId = nextClipId('zwnd');
      const arrows = [];
      const rowStep = 14;
      const colStep = 30;
      const rows = Math.max(1, Math.floor((H - 8) / rowStep));
      const startY = (H - (rows - 1) * rowStep) / 2;
      for (let r = 0; r < rows; r++) {
        const y = startY + r * rowStep;
        const xOff = (r % 2) * (colStep * 0.45);
        for (let x = 6 + xOff; x < W - 14; x += colStep) {
          const xEnd = Math.min(W - 5, x + 21);
          const len = xEnd - x;
          if (len < 11) continue;
          const mid = x + len * 0.45;
          arrows.push(`
            <path d="M ${x.toFixed(1)} ${y.toFixed(1)} Q ${(x + len * 0.25).toFixed(1)} ${(y - 2.4).toFixed(1)} ${mid.toFixed(1)} ${y.toFixed(1)} T ${(xEnd - 4.5).toFixed(1)} ${y.toFixed(1)}" fill="none" stroke="${col}" stroke-width="1.45" stroke-linecap="round"/>
            <polygon points="${xEnd.toFixed(1)},${y.toFixed(1)} ${(xEnd - 5.5).toFixed(1)},${(y - 3.0).toFixed(1)} ${(xEnd - 5.5).toFixed(1)},${(y + 3.0).toFixed(1)}" fill="${col}"/>
          `);
        }
      }
      if (arrows.length === 0) {
        const y = H / 2;
        arrows.push(`
          <line x1="4" y1="${y.toFixed(1)}" x2="${Math.max(8, W - 7).toFixed(1)}" y2="${y.toFixed(1)}" stroke="${col}" stroke-width="1.4" stroke-linecap="round"/>
          <polygon points="${(W - 3).toFixed(1)},${y.toFixed(1)} ${(W - 8).toFixed(1)},${(y - 2.8).toFixed(1)} ${(W - 8).toFixed(1)},${(y + 2.8).toFixed(1)}" fill="${col}"/>
        `);
      }
      return `
        <defs><clipPath id="${clipId}"><rect x="1.5" y="1.5" width="${W - 3}" height="${H - 3}" rx="4"/></clipPath></defs>
        <rect x="1.5" y="1.5" width="${W - 3}" height="${H - 3}" rx="4" fill="${fillBg}" fill-opacity="${colored ? '0.32' : '0.45'}" stroke="${col}" stroke-width="1.5" stroke-dasharray="6 3"/>
        <g clip-path="url(#${clipId})">${arrows.join('')}</g>
      `;
    }
  },
  {
    id: 'zone-view',
    num: 'A2',
    category: 'siteAnalysis',
    name: { cs: 'Výhled / Průhled', en: 'View / Sightline' },
    desc: { cs: '5 × 2,5 m (směr výhledu)', en: '5 × 2.5 m (sightline)' },
    w: 5, h: 2.5, keepRatio: false, dynamicScale: true,
    supportsCustomColor: true,
    defaultColor: '#16a34a',
    defaultOpacity: 0.5,
    renderSvg: (W, H, colored, item) => {
      const col = colored ? ((item && item.customColor) || '#16a34a') : '#1e2420';
      const fillBg = colored ? col : '#e2e8f0';
      const clipId = nextClipId('zvw');
      const rays = [];
      const rowStep = 14;
      const rows = Math.max(1, Math.floor((H - 8) / rowStep));
      const startY = (H - (rows - 1) * rowStep) / 2;
      const eyeX = Math.min(14, W * 0.16);
      for (let r = 0; r < rows; r++) {
        const y = startY + r * rowStep;
        const x0 = Math.min(eyeX + 9, W * 0.25);
        const x1 = W - 6;
        if (x1 > x0 + 8) {
          rays.push(`<line x1="${x0.toFixed(1)}" y1="${y.toFixed(1)}" x2="${(x1 - 5).toFixed(1)}" y2="${y.toFixed(1)}" stroke="${col}" stroke-width="1.35" stroke-dasharray="7 3.5" stroke-linecap="round"/>`);
          // Repeating chevrons along sightline
          for (let cx = x0 + 16; cx < x1 - 12; cx += 24) {
            rays.push(`<polyline points="${(cx - 3.5).toFixed(1)},${(y - 3).toFixed(1)} ${cx.toFixed(1)},${y.toFixed(1)} ${(cx - 3.5).toFixed(1)},${(y + 3).toFixed(1)}" fill="none" stroke="${col}" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>`);
          }
          rays.push(`<polygon points="${x1.toFixed(1)},${y.toFixed(1)} ${(x1 - 6).toFixed(1)},${(y - 3.2).toFixed(1)} ${(x1 - 6).toFixed(1)},${(y + 3.2).toFixed(1)}" fill="${col}"/>`);
        }
      }
      const cy = H / 2;
      const eyeIcon = W >= 36 ? `
        <path d="M ${(eyeX - 7).toFixed(1)} ${cy.toFixed(1)} Q ${eyeX.toFixed(1)} ${(cy - 6).toFixed(1)} ${(eyeX + 7).toFixed(1)} ${cy.toFixed(1)} Q ${eyeX.toFixed(1)} ${(cy + 6).toFixed(1)} ${(eyeX - 7).toFixed(1)} ${cy.toFixed(1)} Z" fill="#ffffff" fill-opacity="0.85" stroke="${col}" stroke-width="1.35"/>
        <circle cx="${eyeX.toFixed(1)}" cy="${cy.toFixed(1)}" r="2.4" fill="${col}"/>
      ` : '';
      return `
        <defs><clipPath id="${clipId}"><rect x="1.5" y="1.5" width="${W - 3}" height="${H - 3}" rx="4"/></clipPath></defs>
        <rect x="1.5" y="1.5" width="${W - 3}" height="${H - 3}" rx="4" fill="${fillBg}" fill-opacity="${colored ? '0.30' : '0.40'}" stroke="${col}" stroke-width="1.5" stroke-dasharray="6 3"/>
        <g clip-path="url(#${clipId})">${rays.join('')}${eyeIcon}</g>
      `;
    }
  },
  {
    id: 'zone-shade-rect',
    num: 'A3',
    category: 'siteAnalysis',
    name: { cs: 'Stín (obdélník)', en: 'Shaded Area (Rect)' },
    desc: { cs: '5 × 3 m (natahovací)', en: '5 × 3 m (resizable)' },
    w: 5, h: 3, keepRatio: false, dynamicScale: true,
    supportsCustomColor: true,
    defaultColor: '#475569',
    defaultOpacity: 0.5,
    renderSvg: (W, H, colored, item) => {
      const col = colored ? ((item && item.customColor) || '#475569') : '#1e2420';
      const fillBg = colored ? col : '#e2e8f0';
      const clipId = nextClipId('zshr');
      const lines = [];
      for (let x = -H; x < W + H; x += 7) {
        lines.push(`<line x1="${x.toFixed(1)}" y1="${H}" x2="${(x + H).toFixed(1)}" y2="0" stroke="${col}" stroke-width="1.05" opacity="0.72"/>`);
      }
      return `
        <defs><clipPath id="${clipId}"><rect x="1.5" y="1.5" width="${W - 3}" height="${H - 3}" rx="2"/></clipPath></defs>
        <rect x="1.5" y="1.5" width="${W - 3}" height="${H - 3}" rx="2" fill="${fillBg}" fill-opacity="${colored ? '0.36' : '0.48'}" stroke="${col}" stroke-width="1.4" stroke-dasharray="5 3"/>
        <g clip-path="url(#${clipId})">${lines.join('')}</g>
      `;
    }
  },
  {
    id: 'zone-shade',
    num: 'A4',
    category: 'siteAnalysis',
    name: { cs: 'Stín (kruh / ovál)', en: 'Shaded Area (Oval)' },
    desc: { cs: '4 × 3 m (natahovací)', en: '4 × 3 m (resizable)' },
    w: 4, h: 3, keepRatio: false, dynamicScale: true,
    supportsCustomColor: true,
    defaultColor: '#475569',
    defaultOpacity: 0.5,
    renderSvg: (W, H, colored, item) => {
      const col = colored ? ((item && item.customColor) || '#475569') : '#1e2420';
      const fillBg = colored ? col : '#e2e8f0';
      const clipId = nextClipId('zsh');
      const lines = [];
      for (let x = -H; x < W + H; x += 7) {
        lines.push(`<line x1="${x.toFixed(1)}" y1="${H}" x2="${(x + H).toFixed(1)}" y2="0" stroke="${col}" stroke-width="1.05" opacity="0.72"/>`);
      }
      return `
        <defs><clipPath id="${clipId}"><ellipse cx="${W / 2}" cy="${H / 2}" rx="${W * 0.47}" ry="${H * 0.46}"/></clipPath></defs>
        <ellipse cx="${W / 2}" cy="${H / 2}" rx="${W * 0.47}" ry="${H * 0.46}" fill="${fillBg}" fill-opacity="${colored ? '0.36' : '0.48'}" stroke="${col}" stroke-width="1.4" stroke-dasharray="5 3"/>
        <g clip-path="url(#${clipId})">${lines.join('')}</g>
      `;
    }
  },
  {
    id: 'zone-sun-area',
    num: 'A5',
    category: 'siteAnalysis',
    name: { cs: 'Slunné místo (výhřevné)', en: 'Sunny / Warm Area' },
    desc: { cs: '4 × 3 m (natahovací)', en: '4 × 3 m (resizable)' },
    w: 4, h: 3, keepRatio: false, dynamicScale: true,
    supportsCustomColor: true,
    defaultColor: '#eab308',
    defaultOpacity: 0.5,
    renderSvg: (W, H, colored, item) => {
      const col = colored ? ((item && item.customColor) || '#eab308') : '#1e2420';
      const fillBg = colored ? col : '#f8fafc';
      const clipId = nextClipId('zsun');
      const cx = W / 2, cy = H / 2;
      const r = Math.min(W, H) * 0.16;
      const rays = Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2;
        const x1 = cx + Math.cos(a) * (r + 2.5);
        const y1 = cy + Math.sin(a) * (r + 2.5);
        const x2 = cx + Math.cos(a) * (r + 7.5);
        const y2 = cy + Math.sin(a) * (r + 7.5);
        return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${col}" stroke-width="1.5" stroke-linecap="round"/>`;
      }).join('');
      const marks = [];
      for (let y = 10; y < H - 8; y += 18) {
        for (let x = 10; x < W - 8; x += 18) {
          if (Math.hypot(x - cx, y - cy) < r + 11) continue;
          marks.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="1.2" fill="${col}" opacity="0.65"/>`);
        }
      }
      return `
        <defs><clipPath id="${clipId}"><rect x="1.5" y="1.5" width="${W - 3}" height="${H - 3}" rx="8"/></clipPath></defs>
        <rect x="1.5" y="1.5" width="${W - 3}" height="${H - 3}" rx="8" fill="${fillBg}" fill-opacity="${colored ? '0.38' : '0.35'}" stroke="${col}" stroke-width="1.5" stroke-dasharray="6 3"/>
        <g clip-path="url(#${clipId})">
          ${marks.join('')}
          <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="${colored ? col : '#ffffff'}" fill-opacity="0.7" stroke="${col}" stroke-width="1.4"/>
          ${rays}
        </g>
      `;
    }
  },
  {
    id: 'zone-dry',
    num: 'A6',
    category: 'siteAnalysis',
    name: { cs: 'Suché místo', en: 'Dry Area' },
    desc: { cs: '5 × 3 m (tečkované)', en: '5 × 3 m (stippled)' },
    w: 5, h: 3, keepRatio: false, dynamicScale: true,
    supportsCustomColor: true,
    defaultColor: '#b4832c',
    defaultOpacity: 0.5,
    renderSvg: (W, H, colored, item) => {
      const col = colored ? ((item && item.customColor) || '#b4832c') : '#1e2420';
      const fillBg = colored ? col : '#f1f5f9';
      const blob = `M ${W * 0.12} ${H * 0.28} C ${W * 0.32} ${H * 0.04}, ${W * 0.78} ${H * 0.12}, ${W * 0.86} ${H * 0.36} C ${W * 0.92} ${H * 0.58}, ${W * 0.76} ${H * 0.92}, ${W * 0.46} ${H * 0.90} C ${W * 0.20} ${H * 0.88}, ${W * 0.04} ${H * 0.66}, ${W * 0.12} ${H * 0.28} Z`;
      const clipId = nextClipId('zdry');
      const dots = [];
      let row = 0;
      for (let y = 7; y < H - 5; y += 10) {
        const xOff = (row % 2) * 5.5;
        for (let x = 7 + xOff; x < W - 5; x += 11) {
          dots.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="1.45" fill="${col}"/>`);
        }
        row++;
      }
      return `
        <defs><clipPath id="${clipId}"><path d="${blob}"/></clipPath></defs>
        <path d="${blob}" fill="${fillBg}" fill-opacity="${colored ? '0.35' : '0.45'}" stroke="${col}" stroke-width="1.5"/>
        <g clip-path="url(#${clipId})">${dots.join('')}</g>
      `;
    }
  },
  {
    id: 'zone-wet',
    num: 'A7',
    category: 'siteAnalysis',
    name: { cs: 'Vlhké / zamokřené místo', en: 'Wet / Moist Area' },
    desc: { cs: '5 × 3 m (šrafované)', en: '5 × 3 m (dashed)' },
    w: 5, h: 3, keepRatio: false, dynamicScale: true,
    supportsCustomColor: true,
    defaultColor: '#0284c7',
    defaultOpacity: 0.5,
    renderSvg: (W, H, colored, item) => {
      const col = colored ? ((item && item.customColor) || '#0284c7') : '#1e2420';
      const fillBg = colored ? col : '#f1f5f9';
      const blob = `M ${W * 0.16} ${H * 0.24} C ${W * 0.36} ${H * 0.04}, ${W * 0.74} ${H * 0.06}, ${W * 0.88} ${H * 0.32} C ${W * 0.98} ${H * 0.58}, ${W * 0.82} ${H * 0.94}, ${W * 0.52} ${H * 0.92} C ${W * 0.24} ${H * 0.90}, ${W * 0.02} ${H * 0.74}, ${W * 0.06} ${H * 0.46} C ${W * 0.08} ${H * 0.34}, ${W * 0.10} ${H * 0.30}, ${W * 0.16} ${H * 0.24} Z`;
      const clipId = nextClipId('zw');
      const dashes = [];
      let row = 0;
      for (let y = 8; y <= H - 6; y += 8.5) {
        const dashOff = (row % 2) * 6;
        dashes.push(`<line x1="2" y1="${y.toFixed(1)}" x2="${(W - 2).toFixed(1)}" y2="${y.toFixed(1)}" stroke="${col}" stroke-width="1.25" stroke-dasharray="10 5 5 5" stroke-dashoffset="${dashOff}" stroke-linecap="round"/>`);
        row++;
      }
      return `
        <defs><clipPath id="${clipId}"><path d="${blob}"/></clipPath></defs>
        <path d="${blob}" fill="${fillBg}" fill-opacity="${colored ? '0.35' : '0.45'}" stroke="${col}" stroke-width="1.5"/>
        <g clip-path="url(#${clipId})">${dashes.join('')}</g>
      `;
    }
  },
  {
    id: 'zone-noise',
    num: 'A8',
    category: 'siteAnalysis',
    name: { cs: 'Hluk / Rušná zóna', en: 'Noise / Disturbance Zone' },
    desc: { cs: '5 × 2 m (silnice, clona)', en: '5 × 2 m (road, screening)' },
    w: 5, h: 2, keepRatio: false, dynamicScale: true,
    supportsCustomColor: true,
    defaultColor: '#dc2626',
    defaultOpacity: 0.5,
    renderSvg: (W, H, colored, item) => {
      const col = colored ? ((item && item.customColor) || '#dc2626') : '#1e2420';
      const fillBg = colored ? col : '#e2e8f0';
      const clipId = nextClipId('znse');
      const waves = [];
      const rowStep = 13;
      const rows = Math.max(1, Math.floor((H - 8) / rowStep));
      const startY = (H - (rows - 1) * rowStep) / 2;
      for (let r = 0; r < rows; r++) {
        const y = startY + r * rowStep;
        let d = `M 4 ${y.toFixed(1)}`;
        let flip = 1;
        for (let x = 12; x < W - 4; x += 8) {
          d += ` Q ${(x - 4).toFixed(1)} ${(y - 3.2 * flip).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;
          flip *= -1;
        }
        waves.push(`<path d="${d}" fill="none" stroke="${col}" stroke-width="1.35" stroke-linecap="round"/>`);
      }
      return `
        <defs><clipPath id="${clipId}"><rect x="1.5" y="1.5" width="${W - 3}" height="${H - 3}" rx="4"/></clipPath></defs>
        <rect x="1.5" y="1.5" width="${W - 3}" height="${H - 3}" rx="4" fill="${fillBg}" fill-opacity="${colored ? '0.28' : '0.42'}" stroke="${col}" stroke-width="1.5" stroke-dasharray="4 3"/>
        <g clip-path="url(#${clipId})">${waves.join('')}</g>
      `;
    }
  },
  {
    id: 'zone-sun-path',
    num: 'A9',
    category: 'siteAnalysis',
    name: { cs: 'Oslunění / Dráha slunce', en: 'Sun Path / Exposure' },
    desc: { cs: '5 × 4 m', en: '5 × 4 m' },
    w: 5, h: 4, keepRatio: true,
    renderSvg: (W, H, colored) => {
      const cx = W / 2, cy = H / 2;
      const rx = W * 0.40, ry = H * 0.36;
      const sunX = cx + rx * 0.72, sunY = cy - ry * 0.75;
      return `
        <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#1e2420" stroke-width="1.2"/>
        <path d="M ${cx - rx * 0.85} ${cy - ry * 0.25} A ${rx * 0.95} ${ry * 0.95} 0 0 1 ${cx + rx * 0.85} ${cy - ry * 0.25}" fill="none" stroke="${colored ? '#d97706' : '#1e2420'}" stroke-width="1.2" stroke-dasharray="4 3"/>
        <circle cx="${sunX}" cy="${sunY}" r="5" fill="${colored ? '#fbbf24' : '#ffffff'}" stroke="#1e2420" stroke-width="1.2"/>
        <text x="${cx}" y="${cy - ry - 4}" text-anchor="middle" font-size="8" font-weight="700" font-family="sans-serif" fill="#1e2420">S</text>
        <text x="${cx}" y="${cy + ry + 9}" text-anchor="middle" font-size="8" font-weight="700" font-family="sans-serif" fill="#1e2420">J</text>
        <text x="${cx - rx - 7}" y="${cy + 3}" text-anchor="middle" font-size="8" font-weight="700" font-family="sans-serif" fill="#1e2420">Z</text>
        <text x="${cx + rx + 7}" y="${cy + 3}" text-anchor="middle" font-size="8" font-weight="700" font-family="sans-serif" fill="#1e2420">V</text>
        <circle cx="${cx}" cy="${cy}" r="6" fill="#1e2420"/>
        <path d="M ${cx} ${cy - 6} A 6 6 0 0 0 ${cx} ${cy + 6} Z" fill="#ffffff" stroke="#1e2420" stroke-width="1"/>
      `;
    }
  },

  // ── TERRAIN & ORIENTATION ──
  {
    id: 'terrain-slope',
    num: 'Z4',
    category: 'terrainOrientation',
    name: { cs: 'Značení svahu', en: 'Slope Marking' },
    desc: { cs: '6 × 2 m (natahovací)', en: '6 × 2 m (resizable)' },
    w: 6, h: 2, keepRatio: false, dynamicScale: true,
    renderSvg: (W, H, colored) => {
      const step = 8;
      const ticks = [];
      let idx = 0;
      for (let x = 5; x <= W - 5; x += step) {
        const y2 = idx % 2 === 0 ? H - 3 : H * 0.56;
        ticks.push(`<line x1="${x}" y1="4" x2="${x}" y2="${y2.toFixed(1)}" stroke="#1e2420" stroke-width="1.05"/>`);
        idx++;
      }
      return `
        <rect x="2" y="4" width="${W - 4}" height="${H - 7}" fill="${colored ? 'rgba(218, 206, 184, 0.35)' : 'none'}" stroke="none"/>
        <line x1="2" y1="4" x2="${W - 2}" y2="4" stroke="#1e2420" stroke-width="1.6"/>
        <line x1="2" y1="${H - 3}" x2="${W - 2}" y2="${H - 3}" stroke="#1e2420" stroke-width="0.9" stroke-dasharray="4 3"/>
        ${ticks.join('')}
      `;
    }
  },
  {
    id: 'terrain-mound',
    num: 'Z5',
    category: 'terrainOrientation',
    name: { cs: 'Terénní modelace (vrstevnice)', en: 'Terrain Modeling (Contours)' },
    desc: { cs: '6 × 4 m', en: '6 × 4 m' },
    w: 6, h: 4, keepRatio: false,
    renderSvg: (W, H, colored) => {
      const cx = W / 2, cy = H / 2;
      return `
        <ellipse cx="${cx}" cy="${cy}" rx="${W * 0.46}" ry="${H * 0.44}" fill="${colored ? '#e5ead8' : '#ffffff'}" fill-opacity="${colored ? '0.65' : '0.6'}" stroke="#1e2420" stroke-width="1.3"/>
        <ellipse cx="${cx}" cy="${cy}" rx="${W * 0.33}" ry="${H * 0.31}" fill="${colored ? '#d5e0c2' : 'none'}" fill-opacity="0.55" stroke="#1e2420" stroke-width="1.1" stroke-dasharray="5 3"/>
        <ellipse cx="${cx}" cy="${cy}" rx="${W * 0.19}" ry="${H * 0.17}" fill="${colored ? '#c4d4ac' : 'none'}" fill-opacity="0.55" stroke="#1e2420" stroke-width="1.0" stroke-dasharray="3 2.5"/>
        <text x="${cx}" y="${cy + H * 0.21}" text-anchor="middle" font-size="6.5" font-family="sans-serif" fill="#1e2420">0,75</text>
        <text x="${cx}" y="${cy + H * 0.34}" text-anchor="middle" font-size="6.5" font-family="sans-serif" fill="#1e2420">0,50</text>
        <text x="${cx}" y="${cy + H * 0.47}" text-anchor="middle" font-size="6.5" font-family="sans-serif" fill="#1e2420">0,25</text>
      `;
    }
  },
  {
    id: 'compass-north',
    num: 'N',
    category: 'terrainOrientation',
    name: { cs: 'Severka / Orientace', en: 'North Arrow / Sun' },
    desc: { cs: 'orientace ke svět. stranám', en: 'compass orientation' },
    w: 2.5, h: 2.5, keepRatio: true,
    renderSvg: (W, H, colored) => {
      const cx = W / 2, cy = H / 2, r = Math.min(W, H) / 2 - 3;
      return `
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="${colored ? '#fffaf0' : '#ffffff'}" fill-opacity="0.85" stroke="#1e2420" stroke-width="1.1"/>
        <polygon points="${cx},${cy - r * 0.85} ${cx + r * 0.24},${cy + r * 0.2} ${cx},${cy}" fill="#1e2420"/>
        <polygon points="${cx},${cy - r * 0.85} ${cx - r * 0.24},${cy + r * 0.2} ${cx},${cy}" fill="none" stroke="#1e2420" stroke-width="1.1"/>
        <text x="${cx}" y="${cy - r * 0.95 + 5}" text-anchor="middle" font-size="8" font-weight="700" font-family="sans-serif" fill="#1e2420">S</text>
      `;
    }
  },
  {
    id: 'entrance-arrow',
    num: '→',
    category: 'terrainOrientation',
    name: { cs: 'Vstup (dům / zahrada)', en: 'Entrance Arrow' },
    desc: { cs: 'označení vstupu', en: 'mark house/garden entry' },
    w: 2, h: 1, keepRatio: false,
    supportsCustomColor: true,
    defaultColor: '#b45309',
    renderSvg: (W, H, colored, item) => {
      const col = colored ? ((item && item.customColor) || '#b45309') : '#1e2420';
      return `
        <line x1="2" y1="${H / 2}" x2="${W - 6}" y2="${H / 2}" stroke="${col}" stroke-width="2.4"/>
        <polygon points="${W - 2},${H / 2} ${W - 11},${H * 0.18} ${W - 11},${H * 0.82}" fill="${col}"/>
      `;
    }
  }
];

window.GD_CATALOG_MAP = {};
window.GD_CATALOG.forEach(item => { window.GD_CATALOG_MAP[item.id] = item; });

// ── OPEN CUSTOM ELEMENTS ENGINE (SVG + gardendesigner-pack JSON v1) ──
window.GD_CustomCatalog = (function () {
  const STORAGE_KEY = 'garden_designer_custom_elements_v1';
  let customDefs = []; // persisted raw definitions: { id, name: {cs,en}, desc: {cs,en}, w, h, keepRatio, svg }

  function sanitizeSvgString(rawSvg) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(String(rawSvg || ''), 'image/svg+xml');
    const parseErr = doc.querySelector('parsererror');
    const root = doc.documentElement;
    if (parseErr || !root || root.tagName.toLowerCase() !== 'svg') {
      throw new Error('Invalid SVG');
    }

    // Remove dangerous elements
    root.querySelectorAll('script, foreignObject, iframe, object, embed, audio, video').forEach(n => n.remove());

    // Strip event handlers & javascript: URLs
    const walk = node => {
      if (node.nodeType === 1) {
        Array.from(node.attributes).forEach(attr => {
          const name = attr.name.toLowerCase();
          const val = (attr.value || '').trim().toLowerCase();
          if (name.startsWith('on') || ((name === 'href' || name === 'xlink:href') && val.startsWith('javascript:'))) {
            node.removeAttribute(attr.name);
          }
        });
        Array.from(node.children).forEach(walk);
      }
    };
    walk(root);

    let vb = root.getAttribute('viewBox');
    if (!vb) {
      const rw = parseFloat(root.getAttribute('width')) || 100;
      const rh = parseFloat(root.getAttribute('height')) || 100;
      vb = `0 0 ${rw} ${rh}`;
    }
    const clean = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    clean.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    clean.setAttribute('viewBox', vb);
    Array.from(root.childNodes).forEach(child => {
      clean.appendChild(document.importNode(child, true));
    });
    return {
      viewBox: vb,
      inner: clean.innerHTML,
      fullSvg: new XMLSerializer().serializeToString(clean)
    };
  }

  function wrapImageAsSvg(dataUrl, natW, natH) {
    const vw = Math.max(10, Math.round(natW || 100));
    const vh = Math.max(10, Math.round(natH || 100));
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vw} ${vh}"><image href="${dataUrl}" x="0" y="0" width="${vw}" height="${vh}" preserveAspectRatio="none"/></svg>`;
  }

  function normalizeLocalized(val, fallback) {
    if (val && typeof val === 'object') {
      return {
        cs: String(val.cs || val.en || fallback),
        en: String(val.en || val.cs || fallback)
      };
    }
    const s = String(val || fallback);
    return { cs: s, en: s };
  }

  function saveStorage() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(customDefs));
    } catch (err) {
      // Ignore storage quota issues
    }
  }

  function mountDef(def) {
    const parsed = sanitizeSvgString(def.svg);
    const id = def.id || `custom_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
    const w = Math.max(0.3, Math.min(50, Number(def.w) || 2));
    const h = Math.max(0.3, Math.min(50, Number(def.h) || 2));
    const name = normalizeLocalized(def.name, 'Custom');
    const dimLabel = `${w} × ${h} m`;
    const desc = def.desc ? normalizeLocalized(def.desc, dimLabel) : { cs: dimLabel, en: dimLabel };
    const cleanDef = { id, name, desc, w, h, keepRatio: !!def.keepRatio, svg: parsed.fullSvg };

    const catItem = {
      id,
      num: '★',
      category: 'custom',
      isCustom: true,
      name,
      desc,
      w,
      h,
      keepRatio: cleanDef.keepRatio,
      renderSvg: (W, H, colored) => {
        // Namespace internal IDs on each render so multiple instances never collide
        const uid = nextClipId('c');
        let body = parsed.inner;
        const foundIds = new Set();
        body.replace(/\bid="([^"]+)"/g, (_, m) => { foundIds.add(m); return ''; });
        foundIds.forEach(oldId => {
          const esc = oldId.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          body = body
            .replace(new RegExp(`\\bid="${esc}"`, 'g'), `id="${uid}_${oldId}"`)
            .replace(new RegExp(`url\\(#${esc}\\)`, 'g'), `url(#${uid}_${oldId})`);
        });
        const bwStyle = colored ? '' : ' style="filter:grayscale(100%) contrast(1.15)"';
        return `<svg x="0" y="0" width="${W}" height="${H}" viewBox="${parsed.viewBox}" preserveAspectRatio="none"${bwStyle}>${body}</svg>`;
      }
    };

    const existingIdx = window.GD_CATALOG.findIndex(x => x.id === id);
    if (existingIdx >= 0) window.GD_CATALOG[existingIdx] = catItem;
    else window.GD_CATALOG.push(catItem);
    window.GD_CATALOG_MAP[id] = catItem;

    const defIdx = customDefs.findIndex(x => x.id === id);
    if (defIdx >= 0) customDefs[defIdx] = cleanDef;
    else customDefs.push(cleanDef);

    return catItem;
  }

  function addCustomElement(def) {
    const item = mountDef(def);
    saveStorage();
    return item;
  }

  function removeCustomElement(id) {
    customDefs = customDefs.filter(d => d.id !== id);
    const idx = window.GD_CATALOG.findIndex(x => x.id === id && x.isCustom);
    if (idx >= 0) window.GD_CATALOG.splice(idx, 1);
    delete window.GD_CATALOG_MAP[id];
    saveStorage();
  }

  function importPack(jsonObj) {
    let list = [];
    if (jsonObj && Array.isArray(jsonObj.elements)) {
      list = jsonObj.elements;
    } else if (Array.isArray(jsonObj)) {
      list = jsonObj;
    } else if (jsonObj && typeof jsonObj === 'object' && jsonObj.svg) {
      list = [jsonObj];
    } else {
      throw new Error('Invalid pack format');
    }

    let count = 0;
    list.forEach(entry => {
      if (entry && entry.svg) {
        mountDef(entry);
        count++;
      }
    });
    if (count === 0) throw new Error('No valid elements found');
    saveStorage();
    return count;
  }

  function exportPack(defsSubset = null) {
    const list = defsSubset || customDefs;
    return {
      format: 'gardendesigner-pack',
      version: 1,
      packName: 'Moje zahradní prvky',
      exportedAt: new Date().toISOString().slice(0, 10),
      elements: list
    };
  }

  function exportUsedForProject(project) {
    if (!project || !Array.isArray(project.items)) return [];
    const usedIds = new Set(project.items.map(it => it.catalogId));
    return customDefs.filter(d => usedIds.has(d.id));
  }

  function createExamplePack() {
    return {
      format: 'gardendesigner-pack',
      version: 1,
      packName: 'Ukázkový balíček vlastních prvků',
      elements: [
        {
          id: 'custom-trampoline',
          name: { cs: 'Trampolína (Ø 3,6 m)', en: 'Trampoline (Ø 3.6 m)' },
          desc: { cs: 'průměr 3,6 m', en: 'diameter 3.6 m' },
          w: 3.6,
          h: 3.6,
          keepRatio: true,
          svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#60a5fa" stroke="#1e2420" stroke-width="2.5"/><circle cx="50" cy="50" r="35" fill="#334155" stroke="#1e2420" stroke-width="1.5"/><circle cx="50" cy="50" r="4" fill="none" stroke="#ffffff" stroke-width="1.4"/></svg>'
        },
        {
          id: 'custom-hot-tub',
          name: { cs: 'Vířivka (2,2 × 2,2 m)', en: 'Hot Tub (2.2 × 2.2 m)' },
          desc: { cs: '2,2 × 2,2 m', en: '2.2 × 2.2 m' },
          w: 2.2,
          h: 2.2,
          keepRatio: true,
          svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect x="4" y="4" width="92" height="92" rx="14" fill="#c79c6d" stroke="#1e2420" stroke-width="2.5"/><rect x="14" y="14" width="72" height="72" rx="10" fill="#8ecae6" stroke="#1e2420" stroke-width="2"/><circle cx="30" cy="30" r="7" fill="none" stroke="#ffffff" stroke-width="1.6"/><circle cx="70" cy="30" r="7" fill="none" stroke="#ffffff" stroke-width="1.6"/><circle cx="30" cy="70" r="7" fill="none" stroke="#ffffff" stroke-width="1.6"/><circle cx="70" cy="70" r="7" fill="none" stroke="#ffffff" stroke-width="1.6"/></svg>'
        }
      ]
    };
  }

  function loadStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const arr = JSON.parse(raw);
      if (Array.isArray(arr)) {
        arr.forEach(def => {
          try { mountDef(def); } catch (_) { /* skip corrupted entry */ }
        });
      }
    } catch (_) {
      // Ignore storage read errors
    }
  }

  loadStorage();

  return {
    sanitizeSvgString,
    wrapImageAsSvg,
    addCustomElement,
    removeCustomElement,
    importPack,
    exportPack,
    exportUsedForProject,
    createExamplePack,
    list: () => customDefs.slice()
  };
})();
