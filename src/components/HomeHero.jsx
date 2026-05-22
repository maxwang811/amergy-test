import { Link } from 'react-router-dom';

/**
 * Home hero — dark navy solar-panel banner with gold-accented headline.
 */
export default function HomeHero() {
  return (
    <section className="home-hero">
      <div className="hero-media" aria-hidden="true">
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
        <div className="hero-overlay" />
      </div>

      <div className="container">
        <div className="hero-content">
          <span className="hero-eyebrow">Commercial &amp; Industrial Solar</span>
          <h1>
            Reliable Energy. <span className="accent">Turnkey Solutions.</span>{' '}
            Real Savings.
          </h1>
          <p>
            Amergy Solar specializes in serving the commercial and industrial
            sectors, with a primary focus on community solar, investment
            opportunities, and financing for a wide range of renewable energy
            projects.
          </p>
          <div className="cta-row">
            <Link to="/contact-us" className="btn btn-secondary btn-lg">
              Get in Touch
            </Link>
            <Link to="/about-us" className="btn btn-ghost btn-lg">
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
