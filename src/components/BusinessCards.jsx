/**
 * "Amergy Solar Business Verticals" — 4 white benefit cards with gold icons.
 */
const ICONS = {
  community: (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6h-6v6H4a1 1 0 01-1-1v-9z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  ),
  finance: (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 19V8m6 11V5m6 14v-7m6 7V11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  engineering: (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M14.7 6.3a4 4 0 00-5.4 5.4L4 17v3h3l5.3-5.3a4 4 0 005.4-5.4l-2.2 2.2-2.4-.6-.6-2.4 2.2-2.2z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  ),
  partnership: (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M7 11l3 3 7-7M5 18a4 4 0 014-4h6a4 4 0 014 4v2H5v-2z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

const VERTICALS = [
  {
    icon: ICONS.community,
    title: 'Community Solar',
    body: 'Accessible, cost-effective renewable energy options for communities and businesses, supporting sustainable local development.',
  },
  {
    icon: ICONS.finance,
    title: 'Financial Stability',
    body: 'Investment structuring and financing for diverse renewable energy projects, ensuring successful implementation with immediate cash flow.',
  },
  {
    icon: ICONS.engineering,
    title: 'Engineering Services',
    body: 'End-to-end engineering, procurement, design, construction, and interconnection of solar installations and energy storage systems.',
  },
  {
    icon: ICONS.partnership,
    title: 'Long-Term Partnership',
    body: 'Ongoing asset operation, monitoring, and maintenance for decades of dependable, performant clean energy generation.',
  },
];

export default function BusinessCards() {
  return (
    <section className="business-verticals">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">Amergy Solar Business Verticals</span>
          <h2 className="section-title">Built for Commercial &amp; Industrial Solar</h2>
          <p className="section-lead">
            Four pillars that allow us to deliver community solar, investment
            opportunities, and financing across a wide range of renewable
            energy projects.
          </p>
        </div>

        <div className="vertical-grid">
          {VERTICALS.map((v) => (
            <article className="vertical-card card" key={v.title}>
              <span className="card-icon">{v.icon}</span>
              <h3>{v.title}</h3>
              <p>{v.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
