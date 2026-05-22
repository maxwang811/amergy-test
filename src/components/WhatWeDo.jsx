import { useReveal } from '../lib/useReveal.js';

const BULLETS = [
  'End-to-end engineering, procurement, design, and construction.',
  'Power-purchase agreement financing with no capital expense.',
  'Advanced monitoring and long-term asset management.',
  'Consistent, dependable energy generation for decades.',
];

export default function WhatWeDo() {
  const textRef  = useReveal();
  const imageRef = useReveal();

  return (
    <section className="engineering-section">
      <div className="container">
        <div className="engineering-grid">
          <div className="engineering-text reveal" ref={textRef}>
            <span className="section-eyebrow">What we do</span>
            <h2 className="section-title">
              Engineering tomorrow&rsquo;s energy infrastructure.
            </h2>
            <p className="section-lead">
              Amergy Solar delivers reliable, turnkey solar projects for
              commercial and industrial clients &mdash; from financing and
              design through interconnection and long-term operations.
            </p>

            <ul className="engineering-bullets">
              {BULLETS.map((line) => (
                <li key={line}>
                  <span className="check" aria-hidden="true">
                    <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M4 10.5l3.5 3.5L16 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="engineering-image reveal reveal-delay-1" ref={imageRef}>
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
