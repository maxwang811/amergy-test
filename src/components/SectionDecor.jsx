/**
 * Decorative line-art accent tucked into the corner of a white section.
 * Purely cosmetic: aria-hidden, never receives pointer events, and rendered
 * behind the section content. Geometry reuses the brand's existing decor
 * vocabulary (see public/images/decor/{sun,panel,bg-scene}.svg).
 *
 * Strokes use `currentColor` so tone/opacity is controlled from _decor.scss.
 *
 *   variant:   'rays' | 'panel' | 'rings' | 'grid'
 *   placement: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
 */

// Gold solar ray-fan emanating from the corner (from sun.svg).
const rays = (
  <svg viewBox="0 0 660 660" fill="none">
    <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="40" y1="40" x2="636.7" y2="102.7" />
      <line x1="40" y1="40" x2="624.6" y2="175.0" />
      <line x1="40" y1="40" x2="603.8" y2="245.2" />
      <line x1="40" y1="40" x2="574.6" y2="312.4" />
      <line x1="40" y1="40" x2="537.4" y2="375.5" />
      <line x1="40" y1="40" x2="492.8" y2="433.7" />
      <line x1="40" y1="40" x2="441.5" y2="485.9" />
      <line x1="40" y1="40" x2="384.1" y2="531.5" />
      <line x1="40" y1="40" x2="321.7" y2="569.7" />
      <line x1="40" y1="40" x2="255.0" y2="600.1" />
      <line x1="40" y1="40" x2="185.1" y2="622.2" />
      <line x1="40" y1="40" x2="113.1" y2="635.5" />
    </g>
    <circle cx="40" cy="40" r="34" fill="currentColor" fillOpacity="0.18" />
    <circle cx="40" cy="40" r="34" fill="none" stroke="currentColor" strokeWidth="2" />
  </svg>
);

// Navy orbital arcs + a small dot cluster (from bg-scene.svg).
const rings = (
  <svg viewBox="0 0 600 600" fill="none">
    <g stroke="currentColor" strokeWidth="1.4" fill="none">
      <circle cx="12" cy="12" r="160" />
      <circle cx="12" cy="12" r="280" />
      <circle cx="12" cy="12" r="400" />
      <circle cx="12" cy="12" r="520" />
    </g>
    <g fill="currentColor">
      <circle cx="372" cy="372" r="4.5" />
      <circle cx="372" cy="416" r="4.5" />
      <circle cx="372" cy="460" r="4.5" />
      <circle cx="416" cy="372" r="4.5" />
      <circle cx="416" cy="416" r="4.5" />
      <circle cx="416" cy="460" r="4.5" />
      <circle cx="460" cy="372" r="4.5" />
      <circle cx="460" cy="416" r="4.5" />
      <circle cx="460" cy="460" r="4.5" />
    </g>
  </svg>
);

// Navy radiating perspective grid: vanishing-point lines + arcs (from bg-scene.svg).
const grid = (
  <svg viewBox="0 0 640 640" fill="none">
    <g stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round">
      <line x1="10" y1="10" x2="622.4" y2="107.0" />
      <line x1="10" y1="10" x2="588.8" y2="232.2" />
      <line x1="10" y1="10" x2="529.9" y2="347.6" />
      <line x1="10" y1="10" x2="448.4" y2="448.4" />
      <line x1="10" y1="10" x2="347.6" y2="529.9" />
      <line x1="10" y1="10" x2="232.2" y2="588.8" />
      <line x1="10" y1="10" x2="107.0" y2="622.4" />
    </g>
    <g stroke="currentColor" strokeWidth="1.2" fill="none">
      <circle cx="10" cy="10" r="150" />
      <circle cx="10" cy="10" r="270" />
      <circle cx="10" cy="10" r="400" />
      <circle cx="10" cy="10" r="540" />
    </g>
  </svg>
);

// Navy solar-panel perspective wireframe (from panel.svg).
const panel = (
  <svg viewBox="0 0 760 560" fill="none">
    <g stroke="currentColor" fill="none" strokeLinejoin="round" strokeLinecap="round">
      <polygon
        points="168,470 748,452 690,250 256,286"
        fill="currentColor"
        fillOpacity="0.05"
        strokeOpacity="0.55"
        strokeWidth="2.2"
      />
      <g strokeOpacity="0.4" strokeWidth="1.2">
        <line x1="250.9" y1="467.4" x2="318" y2="280.9" />
        <line x1="333.7" y1="464.9" x2="380" y2="275.7" />
        <line x1="416.6" y1="462.3" x2="442" y2="270.6" />
        <line x1="499.4" y1="459.7" x2="504" y2="265.4" />
        <line x1="582.3" y1="457.1" x2="566" y2="260.3" />
        <line x1="665.1" y1="454.6" x2="628" y2="255.1" />
        <line x1="190" y1="424" x2="733.5" y2="401.5" />
        <line x1="212" y1="378" x2="719" y2="351" />
        <line x1="234" y1="332" x2="704.5" y2="300.5" />
      </g>
      <g strokeOpacity="0.5" strokeWidth="2">
        <line x1="295.6" y1="466" x2="301.6" y2="544" />
        <line x1="620.4" y1="456" x2="626.4" y2="544" />
      </g>
    </g>
  </svg>
);

const MOTIFS = { rays, rings, grid, panel };

export default function SectionDecor({ variant = 'rings', placement = 'top-right' }) {
  const motif = MOTIFS[variant] || MOTIFS.rings;
  return (
    <span
      className={`section-decor section-decor--${variant} section-decor--${placement}`}
      aria-hidden="true"
    >
      {motif}
    </span>
  );
}
