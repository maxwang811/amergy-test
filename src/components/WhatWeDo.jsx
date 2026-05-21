const FEATURES = [
  {
    icon: '/images/icons/check.svg',
    title: 'Leveraging solar energy to generate revenue and savings.',
    body: 'Engineering, procurement, design, construction, interconnection, and long-term operations.',
  },
  {
    icon: '/images/icons/check.svg',
    title: 'Power purchase agreement financing, immediate cash flow, energy savings with no capital expense.',
    body: 'Consistent, performant and dependable energy generation for decades.',
  },
  {
    icon: '/images/icons/check.svg',
    title: 'Integrate Advanced Monitoring & Asset Management',
    body: 'Consistent, performant and dependable energy generation for decades.',
  },
];

export default function WhatWeDo() {
  return (
    <section className="what-we-do">
      <div className="container">
        <div className="section-head">
          <h2>What We Do</h2>
          <p>
            Amergy Solar delivers reliable, turnkey solar projects for
            commercial and industrial clients — from financing and design
            through interconnection and long-term operations.
          </p>
        </div>

        <div className="features">
          {FEATURES.map((f) => (
            <article key={f.title} className="feature">
              <div className="feature-icon">
                <img src={f.icon} alt="" aria-hidden="true" />
              </div>
              <h3>{f.title}</h3>
              <p>{f.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
