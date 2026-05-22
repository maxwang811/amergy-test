import { Link } from 'react-router-dom';
import { useReveal } from '../lib/useReveal.js';

/**
 * Apple-style home hero: massive bold near-black headline, refined subhead,
 * black pill CTA + text-link CTA. The existing /video/home.mp4 plays inside
 * a wide rounded media card below the content.
 */
export default function HomeHero() {
  const contentRef = useReveal();
  const mediaRef = useReveal();

  return (
    <section className="home-hero">
      <div className="container">
        <div className="hero-content reveal" ref={contentRef}>
          <span className="hero-eyebrow">Commercial &amp; Industrial Solar</span>
          <h1>
            Reliable energy.
            <br />
            Turnkey solutions.
            <br />
            <span className="accent">Real savings.</span>
          </h1>
          <p className="hero-sub">
            End-to-end solar for the businesses that power America — from
            financing and design through interconnection and decades of
            dependable operation.
          </p>
          <div className="cta-row">
            <Link to="/contact-us" className="btn btn-primary btn-lg">
              Get a free assessment
            </Link>
            <Link to="/about-us" className="btn btn-secondary btn-lg">
              Learn more <span className="arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <div
          className="hero-media-card reveal reveal-delay-1"
          ref={mediaRef}
          aria-hidden="true"
        >
          <video
            src="/video/home.mp4"
            autoPlay
            muted
            loop
            playsInline
            poster="/images/portfolio/commercial_main.jpg"
          >
            <img src="/images/portfolio/commercial_main.jpg" alt="" />
          </video>
        </div>
      </div>
    </section>
  );
}
