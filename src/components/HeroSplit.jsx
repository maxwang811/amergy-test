export default function HeroSplit() {
  return (
    <section className="hero-split">
      <div className="hero-split-inner">
        <div className="hero-left">
          <svg
            className="hero-grid"
            viewBox="0 0 600 480"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <pattern id="heroGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#ffffff" strokeWidth="1" strokeOpacity="0.35" />
              </pattern>
              <filter id="heroWave" x="-20%" y="-20%" width="140%" height="140%">
                <feTurbulence type="fractalNoise" baseFrequency="0.012 0.018" numOctaves="2" seed="3" />
                <feDisplacementMap in="SourceGraphic" scale="36" />
              </filter>
            </defs>
            <rect
              width="600"
              height="480"
              fill="url(#heroGrid)"
              filter="url(#heroWave)"
            />
          </svg>

          <div className="hero-copy">
            <h1>Reliable Energy. Turnkey Solutions. Real Savings.</h1>
            <p>
              Amergy Solar specializes in serving the commercial and industrial sectors,
              with a primary focus on community solar, investment opportunities, and
              financing for a wide range of renewable energy projects.
            </p>
            <a className="hero-cta" href="#what-we-do">Learn</a>
          </div>
        </div>

        <div
          className="hero-right"
          style={{ backgroundImage: "url('/images/banner/banner1.png')" }}
          role="img"
          aria-label="Solar panels installed on a rooftop"
        />
      </div>
    </section>
  );
}
