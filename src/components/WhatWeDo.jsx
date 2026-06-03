import { useScrollReveal } from '../lib/scroll/useScrollReveal.js';
import { useSplitWords } from '../lib/scroll/useSplitWords.js';
import { useRevealMix } from '../lib/scroll/useRevealMix.js';
import { useDrawSVG } from '../lib/scroll/useDrawSVG.js';
import { mergeRefs } from '../lib/scroll/mergeRefs.js';
import SectionDecor from './SectionDecor.jsx';

const PILLARS = [
  {
    title: 'Engineering',
    body: 'End-to-end engineering, procurement, design, and construction.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M14.7 6.3a4 4 0 00-5.4 5.4L4 17v3h3l5.3-5.3a4 4 0 005.4-5.4l-2.2 2.2-2.4-.6-.6-2.4 2.2-2.2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'PPA Financing',
    body: 'Power-purchase agreement financing with no capital expense.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M4 19V8m6 11V5m6 14v-7m6 7V11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Asset Monitoring',
    body: 'Advanced monitoring and long-term asset management programs.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M3 17l5-5 4 4 8-9M14 7h6v6" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Grid Independence',
    body: 'Consistent, dependable energy generation for decades to come.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M12 2v6M12 16v6M2 12h6M16 12h6M5 5l4 4M15 15l4 4M5 19l4-4M15 9l4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
];

function PillarCard({ pillar }) {
  const iconRef = useDrawSVG({ duration: 1.2, delay: 0.2, start: 'top 85%' });
  return (
    <article className="synthesis-card fx-item">
      <span className="synthesis-card__icon" aria-hidden="true" ref={iconRef}>
        {pillar.icon}
      </span>
      <h3 className="synthesis-card__title">{pillar.title}</h3>
      <p className="synthesis-card__body">{pillar.body}</p>
    </article>
  );
}

export default function WhatWeDo() {
  const splitRef = useSplitWords();
  const headRef = useScrollReveal({ variant: 'staggerWords' });
  const gridRef = useRevealMix({
    variants: ['clipReveal', 'blurIn', 'risingTide', 'unfold'],
    stagger: 0.14,
  });

  return (
    <section className="vertical-synthesis page-section">
      <SectionDecor variant="rays" placement="top-right" />
      <div className="container">
        <div className="section-head section-head--split reveal">
          <div>
            <h2 className="section-head__title" ref={mergeRefs(splitRef, headRef)}>
              Vertical Synthesis
            </h2>
          </div>
          <p className="section-head__lead">
            Four engineering pillars that combine to deliver reliable, turnkey
            solar projects for commercial and industrial clients — from
            financing and design through interconnection and operations.
          </p>
        </div>

        <div className="synthesis-grid reveal reveal-delay-1" ref={gridRef}>
          {PILLARS.map((p) => (
            <PillarCard key={p.title} pillar={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
