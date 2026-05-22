/**
 * "Engineering Tomorrow's Energy Infrastructure" — two-column image+text
 * block that lives on the Home page.
 */
const BULLETS = [
  'End-to-end engineering, procurement, design, and construction.',
  'Power-purchase agreement financing with no capital expense.',
  'Advanced monitoring and long-term asset management.',
  'Consistent, dependable energy generation for decades.',
];

export default function WhatWeDo() {
  return (
    <section className="engineering-section">
      <div className="container">
        <div className="engineering-grid">
          <div className="engineering-text">
            <span className="section-eyebrow">What We Do</span>
            <h2 className="section-title">
              Engineering Tomorrow's Energy Infrastructure
            </h2>
            <p className="section-lead">
              Amergy Solar delivers reliable, turnkey solar projects for
              commercial and industrial clients — from financing and design
              through interconnection and long-term operations.
            </p>

            <ul className="engineering-bullets">
              {BULLETS.map((line) => (
                <li key={line}>
                  <span className="check" aria-hidden="true">
                    <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M4 10.5l3.5 3.5L16 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="engineering-image">
            <div
              className="img"
              style={{ backgroundImage: "url('/images/portfolio/commercial_main.jpg')" }}
              role="img"
              aria-label="Solar engineering on a commercial rooftop"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
