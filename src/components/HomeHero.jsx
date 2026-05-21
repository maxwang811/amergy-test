import { Link } from 'react-router-dom';

/**
 * Home hero — mirrors the live site's "Reliable Energy. Turnkey Solutions.
 * Real Savings." block. Uses the local home.mp4 background for motion; falls
 * back to a darkened image if the video can't play.
 */
export default function HomeHero() {
  return (
    <section className="home-hero">
      <div className="hero-media" aria-hidden="true">
        {/* The original site uses /video/home.mp4 (~34 MB, stored via Git LFS).
            We keep the <video> tag for parity, but supply a poster image so the
            hero looks identical even if the video file is not yet downloaded. */}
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
          <h1>
            Reliable Energy. <span>Turnkey Solutions.</span> Real Savings.
          </h1>
          <p>
            Amergy Solar specializes in serving the commercial and industrial
            sectors, with a primary focus on community solar, investment
            opportunities, and financing for a wide range of renewable energy
            projects.
          </p>
          <div className="cta-row">
            <Link to="/about-us" className="loading-more">
              Learn
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
