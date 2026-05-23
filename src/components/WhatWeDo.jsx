import { useReveal } from '../lib/useReveal.js';

const PILLARS = [
  {
    tag: '[VS_01]',
    title: 'Engineering',
    body: 'End-to-end engineering, procurement, design, and construction.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M14.7 6.3a4 4 0 00-5.4 5.4L4 17v3h3l5.3-5.3a4 4 0 005.4-5.4l-2.2 2.2-2.4-.6-.6-2.4 2.2-2.2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    tag: '[VS_02]',
    title: 'PPA Financing',
    body: 'Power-purchase agreement financing with no capital expense.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M4 19V8m6 11V5m6 14v-7m6 7V11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    tag: '[VS_03]',
    title: 'Asset Monitoring',
    body: 'Advanced monitoring and long-term asset management programs.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M3 17l5-5 4 4 8-9M14 7h6v6" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    tag: '[VS_04]',
    title: 'Grid Independence',
    body: 'Consistent, dependable energy generation for decades to come.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M12 2v6M12 16v6M2 12h6M16 12h6M5 5l4 4M15 15l4 4M5 19l4-4M15 9l4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function WhatWeDo() {
  const headRef = useReveal();
  const gridRef = useReveal();

  return (
    <section className="vertical-synthesis page-section">
      <div className="container">
        <div className="section-head section-head--split reveal" ref={headRef}>
          <div>
            <span className="section-head__index">[02] // CAPABILITIES</span>
            <h2 className="section-head__title">Vertical Synthesis</h2>
          </div>
          <p className="section-head__lead">
            Four engineering pillars that combine to deliver reliable, turnkey
            solar projects for commercial and industrial clients — from
            financing and design through interconnection and operations.
          </p>
        </div>

        <div className="synthesis-grid reveal reveal-delay-1" ref={gridRef}>
          {PILLARS.map((p) => (
            <article className="synthesis-card" key={p.title}>
              <span className="synthesis-card__tag">{p.tag}</span>
              <span className="synthesis-card__icon" aria-hidden="true">{p.icon}</span>
              <h3 className="synthesis-card__title">{p.title}</h3>
              <p className="synthesis-card__body">{p.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
