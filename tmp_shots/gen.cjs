const fs = require('fs');
const path = require('path');

const GOLD = '#F5C518';
const NAVY = '#1A1140';
const rad = (d) => (d * Math.PI) / 180;
const n = (v) => Math.round(v * 10) / 10;
const lerp = (a, b, t) => a + (b - a) * t;

const OUT = path.resolve(__dirname, '../public/images/decor');

// ---------------------------------------------------------------------------
// SUN  (anchored to the page's top-left corner)
// A glowing gold disk sitting in the corner with a clean radiating sunburst.
// ---------------------------------------------------------------------------
function buildSun() {
  const W = 720;
  const H = 600;
  const C = { x: 72, y: 64 };
  const R = 66;
  const count = 26;
  const a0 = -6;
  const a1 = 99;
  const len = 660;

  const rays = [];
  for (let i = 0; i < count; i++) {
    const a = a0 + ((a1 - a0) * i) / (count - 1);
    const x2 = C.x + len * Math.cos(rad(a));
    const y2 = C.y + len * Math.sin(rad(a));
    rays.push(`<line x1="${C.x}" y1="${C.y}" x2="${n(x2)}" y2="${n(y2)}"/>`);
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" fill="none">
  <defs>
    <radialGradient id="sunGlow" cx="${C.x}" cy="${C.y}" r="250" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="${GOLD}" stop-opacity="0.22"/>
      <stop offset="0.5" stop-color="${GOLD}" stop-opacity="0.07"/>
      <stop offset="1" stop-color="${GOLD}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="sunDisk" cx="${C.x}" cy="${C.y}" r="${R}" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="${GOLD}" stop-opacity="0.34"/>
      <stop offset="0.75" stop-color="${GOLD}" stop-opacity="0.20"/>
      <stop offset="1" stop-color="${GOLD}" stop-opacity="0.12"/>
    </radialGradient>
    <radialGradient id="rayFade" cx="${C.x}" cy="${C.y}" r="${len}" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#fff"/>
      <stop offset="0.16" stop-color="#fff"/>
      <stop offset="1" stop-color="#000"/>
    </radialGradient>
    <mask id="rayMask"><rect width="${W}" height="${H}" fill="url(#rayFade)"/></mask>
  </defs>
  <circle cx="${C.x}" cy="${C.y}" r="250" fill="url(#sunGlow)"/>
  <g mask="url(#rayMask)" stroke="${GOLD}" stroke-width="1.6" stroke-opacity="0.5" stroke-linecap="round" fill="none">
    ${rays.join('\n    ')}
  </g>
  <circle cx="${C.x}" cy="${C.y}" r="${R}" fill="url(#sunDisk)"/>
  <circle cx="${C.x}" cy="${C.y}" r="${R}" fill="none" stroke="${GOLD}" stroke-opacity="0.6" stroke-width="2"/>
</svg>
`;
}

// ---------------------------------------------------------------------------
// PANEL  (anchored to the page's bottom-right corner)
// A photovoltaic module drawn in perspective: a tilted quad subdivided into a
// grid of cells, with a frame and two support legs.
// ---------------------------------------------------------------------------
function buildPanel() {
  const W = 760;
  const H = 560;
  // Quad corners: near edge (lower/wider) + far edge (higher/narrower).
  const NL = [168, 470]; // near-left  (front bottom-left)
  const NR = [748, 452]; // near-right (front bottom-right)
  const FR = [690, 250]; // far-right  (back top-right)
  const FL = [256, 286]; // far-left   (back top-left)
  const cols = 7;
  const rows = 4;

  const grid = [];
  // columns (front->back)
  for (let i = 1; i < cols; i++) {
    const t = i / cols;
    const a = [lerp(NL[0], NR[0], t), lerp(NL[1], NR[1], t)];
    const b = [lerp(FL[0], FR[0], t), lerp(FL[1], FR[1], t)];
    grid.push(`<line x1="${n(a[0])}" y1="${n(a[1])}" x2="${n(b[0])}" y2="${n(b[1])}"/>`);
  }
  // rows (left->right)
  for (let j = 1; j < rows; j++) {
    const t = j / rows;
    const a = [lerp(NL[0], FL[0], t), lerp(NL[1], FL[1], t)];
    const b = [lerp(NR[0], FR[0], t), lerp(NR[1], FR[1], t)];
    grid.push(`<line x1="${n(a[0])}" y1="${n(a[1])}" x2="${n(b[0])}" y2="${n(b[1])}"/>`);
  }

  // support legs dropping from the front (near) edge
  const legs = [];
  [0.22, 0.78].forEach((t) => {
    const x = lerp(NL[0], NR[0], t);
    const y = lerp(NL[1], NR[1], t);
    legs.push(`<line x1="${n(x)}" y1="${n(y)}" x2="${n(x + 6)}" y2="544"/>`);
  });

  const quad = `${NL.join(',')} ${NR.join(',')} ${FR.join(',')} ${FL.join(',')}`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" fill="none">
  <g stroke="${NAVY}" fill="none" stroke-linejoin="round" stroke-linecap="round">
    <polygon points="${quad}" fill="${NAVY}" fill-opacity="0.045" stroke-opacity="0.36" stroke-width="2.2"/>
    <g stroke-opacity="0.24" stroke-width="1.2">
      ${grid.join('\n      ')}
    </g>
    <g stroke-opacity="0.3" stroke-width="2">
      ${legs.join('\n      ')}
    </g>
  </g>
</svg>
`;
}

fs.writeFileSync(path.join(OUT, 'sun.svg'), buildSun());
fs.writeFileSync(path.join(OUT, 'panel.svg'), buildPanel());
console.log('wrote sun.svg + panel.svg to', OUT);
