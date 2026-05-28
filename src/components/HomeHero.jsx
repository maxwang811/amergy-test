import { Link } from 'react-router-dom';
import { useHeroParallax } from '../lib/useHeroParallax.js';

export default function HomeHero() {
  const heroRef = useHeroParallax();

  return (
    <section className="home-hero home-hero--photo" ref={heroRef}>
      <div
        className="home-hero__bg"
        style={{ backgroundImage: "url('/images/portfolio/Tinton Falls, NJ 1.8MW.jpg')" }}
        aria-hidden="true"
      />
      <div className="home-hero__overlay" aria-hidden="true" />
      <div className="home-hero__content">
        <div className="container">
          <div className="hero-meta">
            <span className="hero-meta-label">Commercial &amp; Industrial Solar</span>
          </div>

          <div className="hero-grid">
            <h1 className="hero-headline">
              Reliable
              <br />
              Energy.
              <br />
              Turnkey
              <br />
              Solutions.
            </h1>

            <div className="hero-aside">
              <p className="hero-aside-lead">
                Amergy Solar specializes in serving the commercial and industrial
                sectors, with a primary focus on community solar, investment
                opportunities, and financing for a wide range of renewable energy
                projects.
              </p>
              <div className="cta-row">
                <Link to="/contact-us" className="btn btn-yellow btn-bracket btn-lg">
                  Get in Touch
                </Link>
                <Link to="/about-us" className="btn btn-ghost btn-lg">
                  Learn More <span className="arrow" aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
