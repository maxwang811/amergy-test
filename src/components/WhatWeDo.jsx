const CARDS = [
  {
    icon: (
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M10 14h44l-6 26H16L10 14z" stroke="#f6bb20" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M18 14l2 26M30 14l1 26M42 14l-1 26M54 14l-6 26" stroke="#f6bb20" strokeWidth="2" />
        <path d="M10 14h44M14 24h36M16 32h32" stroke="#f6bb20" strokeWidth="2" />
        <path d="M32 40v10M22 54h20" stroke="#f6bb20" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
    title: 'Leveraging solar energy to generate revenue and savings.',
    body: 'Engineering, procurement, design, construction, interconnection, and long-term operations.',
  },
  {
    icon: (
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M20 56V12h24v44" stroke="#f6bb20" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M26 20h3M35 20h3M26 28h3M35 28h3M26 36h3M35 36h3M26 44h3M35 44h3" stroke="#f6bb20" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M14 56h36" stroke="#f6bb20" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
    title: 'Power purchase agreement financing, immediate cash flow, energy savings with no capital expense.',
    body: 'Consistent, performance and dependable energy generation for decades.',
  },
  {
    icon: (
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M34 6 L18 36 H30 L26 58 L46 28 H34 Z" stroke="#f6bb20" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M50 12l4-4M54 22h6M10 12l-4-4M6 22H2M14 50l-4 4" stroke="#f6bb20" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
    title: 'Integrate Advanced Monitoring & Asset Management',
    body: 'Consistent, performance and dependable energy generation for decades.',
  },
];

export default function WhatWeDo() {
  return (
    <section className="what-we-do" id="what-we-do">
      <div className="what-we-do-inner">
        <h2 className="what-we-do-title">What We Do</h2>
        <div className="what-we-do-grid">
          {CARDS.map((card, i) => (
            <article className="wwd-card" key={i}>
              <div className="wwd-icon">{card.icon}</div>
              <h3 className="wwd-card-title">{card.title}</h3>
              <p className="wwd-card-body">{card.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
