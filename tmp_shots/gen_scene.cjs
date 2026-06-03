const fs = require('fs');
const path = require('path');

// Canvas matches a typical desktop viewport so `background-size: cover` crops
// as little as possible.
const W = 1440;
const H = 900;

const GOLD = '#F5C518';
const NAVY = '#1A1140';

const rad = (deg) => (deg * Math.PI) / 180;
const n = (v) => Math.round(v * 10) / 10;

const parts = [];

// ---------------------------------------------------------------------------
// 1) Sun-ray fan rising from a point near the top-left "horizon".
// ---------------------------------------------------------------------------
const sun = { x: 18, y: 120, len: 1020, a0: -2, a1: 82, count: 26, fade: 760 };
const rays = [];
for (let i = 0; i < sun.count; i++) {
  const a = sun.a0 + ((sun.a1 - sun.a0) * i) / (sun.count - 1);
  const x2 = sun.x + sun.len * Math.cos(rad(a));
  const y2 = sun.y + sun.len * Math.sin(rad(a));
  rays.push(`<line x1="${sun.x}" y1="${sun.y}" x2="${n(x2)}" y2="${n(y2)}"/>`);
}
parts.push(`
  <defs>
    <radialGradient id="sunFade" cx="${sun.x}" cy="${sun.y}" r="${sun.fade}" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#fff"/>
      <stop offset="0.42" stop-color="#fff"/>
      <stop offset="0.72" stop-color="#888"/>
      <stop offset="1" stop-color="#000"/>
    </radialGradient>
    <mask id="sunMask"><rect width="${W}" height="${H}" fill="url(#sunFade)"/></mask>
    <clipPath id="gridClip"><rect x="720" y="430" width="${W - 720}" height="${H - 430}"/></clipPath>
  </defs>
  <g mask="url(#sunMask)" stroke="${GOLD}" stroke-width="1" stroke-opacity="0.5" fill="none" stroke-linecap="round">
    ${rays.join('\n    ')}
  </g>`);

// ---------------------------------------------------------------------------
// 2) Faint orbital circle on the right.
// ---------------------------------------------------------------------------
parts.push(`
  <circle cx="1060" cy="236" r="132" fill="none" stroke="${NAVY}" stroke-opacity="0.09" stroke-width="1.1"/>`);

// ---------------------------------------------------------------------------
// 3) Dot helpers.
// ---------------------------------------------------------------------------
function dotGrid(x0, y0, cols, rows, gap, op = 0.2, r = 1.7) {
  const c = [];
  for (let ix = 0; ix < cols; ix++) {
    for (let iy = 0; iy < rows; iy++) {
      c.push(`<circle cx="${n(x0 + ix * gap)}" cy="${n(y0 + iy * gap)}" r="${r}"/>`);
    }
  }
  return `<g fill="${NAVY}" fill-opacity="${op}">${c.join('')}</g>`;
}
function dotTriangle(x0, y0, gap, op = 0.24, r = 1.7) {
  const c = [];
  for (let row = 0; row < 4; row++) {
    for (let k = 0; k <= row; k++) {
      c.push(`<circle cx="${n(x0 - row * gap + k * gap)}" cy="${n(y0 + row * gap)}" r="${r}"/>`);
    }
  }
  return `<g fill="${NAVY}" fill-opacity="${op}">${c.join('')}</g>`;
}

// small dot cluster upper-right of the circle
parts.push(dotTriangle(1356, 232, 16, 0.16));
// vertical strip on the left edge
parts.push(dotGrid(18, 556, 2, 11, 18, 0.14));
// wide strip bottom-left
parts.push(dotGrid(300, 832, 7, 3, 20, 0.14));

// ---------------------------------------------------------------------------
// 4) Perspective / topographic grid in the bottom-right.
// ---------------------------------------------------------------------------
const vp = { x: 1486, y: 690 };
const gridLines = [];
// radial spokes toward the left edge of the clip region and the bottom edge
const leftYs = [402, 470, 540, 612, 686, 762, 838];
leftYs.forEach((y) => gridLines.push(`<line x1="${vp.x}" y1="${vp.y}" x2="724" y2="${y}"/>`));
const botXs = [792, 884, 980, 1080, 1184, 1292];
botXs.forEach((x) => gridLines.push(`<line x1="${vp.x}" y1="${vp.y}" x2="${x}" y2="900"/>`));
// concentric arcs (full circles centred on the vanishing point, clipped)
const arcs = [];
[200, 296, 392, 488].forEach((r) =>
  arcs.push(`<circle cx="${vp.x}" cy="${vp.y}" r="${r}" fill="none"/>`)
);
parts.push(`
  <g clip-path="url(#gridClip)" stroke="${NAVY}" stroke-opacity="0.09" stroke-width="1" fill="none">
    ${gridLines.join('\n    ')}
    ${arcs.join('\n    ')}
  </g>`);

// ---------------------------------------------------------------------------
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" fill="none">${parts.join('')}\n</svg>\n`;

const out = path.resolve(__dirname, '../public/images/decor/bg-scene.svg');
fs.writeFileSync(out, svg);
console.log('wrote', out, svg.length, 'bytes');
