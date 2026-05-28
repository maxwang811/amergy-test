import { useScrollReveal } from '../lib/scroll/useScrollReveal.js';
import { useSplitWords } from '../lib/scroll/useSplitWords.js';
import { useHorizontalScroll } from '../lib/scroll/useHorizontalScroll.js';
import { mergeRefs } from '../lib/scroll/mergeRefs.js';

const ICONS = {
  community: (
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6h-6v6H4a1 1 0 01-1-1v-9z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  ),
  finance: (
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M4 19V8m6 11V5m6 14v-7m6 7V11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  engineering: (
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M14.7 6.3a4 4 0 00-5.4 5.4L4 17v3h3l5.3-5.3a4 4 0 005.4-5.4l-2.2 2.2-2.4-.6-.6-2.4 2.2-2.2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  ),
  partnership: (
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M7 11l3 3 7-7M5 18a4 4 0 014-4h6a4 4 0 014 4v2H5v-2z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

const VERTICALS = [
  {
    icon: ICONS.community,
    title: 'Community Solar',
    body: 'Accessible, cost-effective renewable energy for communities and businesses, supporting sustainable local development.',
  },
  {
    icon: ICONS.finance,
    title: 'Financial Stability',
    body: 'Investment structuring and financing for diverse renewable energy projects, with immediate cash flow.',
  },
  {
    icon: ICONS.engineering,
    title: 'Engineering Services',
    body: 'End-to-end engineering, procurement, design, construction, and interconnection of solar and storage systems.',
  },
  {
    icon: ICONS.partnership,
    title: 'Long-Term Partnership',
    body: 'Ongoing asset operation, monitoring, and maintenance for decades of dependable clean energy generation.',
  },
];

export default function BusinessCards() {
  const titleSplit = useSplitWords();
  const titleReveal = useScrollReveal({ variant: 'staggerWords' });
  const horizontalRef = useHorizontalScroll({ minWidth: 992 });

  return (
    <section className="business-verticals page-section h-pin" ref={horizontalRef}>
      <div className="container">
        <div className="section-head section-head--split reveal">
          <div>
            <h2 className="section-head__title" ref={mergeRefs(titleSplit, titleReveal)}>
              Built for C&amp;I Solar
            </h2>
          </div>
          <p className="section-head__lead">
            Four pillars that allow us to deliver community solar, investment
            opportunities, and financing across a wide range of renewable
            energy projects.
          </p>
        </div>
      </div>

      <div className="vertical-grid-outer">
        <div className="vertical-grid reveal reveal-delay-1 h-track">
          {VERTICALS.map((v) => (
            <article className="vertical-card fx-item" key={v.title}>
              <span className="vertical-card__icon" aria-hidden="true">{v.icon}</span>
              <h3 className="vertical-card__title">{v.title}</h3>
              <p className="vertical-card__body">{v.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
