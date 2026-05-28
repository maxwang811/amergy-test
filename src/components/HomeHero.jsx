import { Link } from 'react-router-dom';
import { useScrubHero } from '../lib/scroll/useScrubHero.js';
import { useSplitWords } from '../lib/scroll/useSplitWords.js';
import { useTypewriter } from '../lib/scroll/useTypewriter.js';
import { useMagnetic } from '../lib/scroll/useMagnetic.js';
import { mergeRefs } from '../lib/scroll/mergeRefs.js';

export default function HomeHero() {
  const splitRef = useSplitWords();
  const { heroRef, bgRef, contentRef, headlineRef } = useScrubHero({ variant: 'parallax' });
  const attachHeadline = mergeRefs(splitRef, headlineRef);

  const eyebrowRef = useTypewriter({ speed: 26, delay: 0.3 });
  const ctaYellowRef = useMagnetic({ strength: 0.35, radius: 140 });
  const ctaGhostRef  = useMagnetic({ strength: 0.25, radius: 120 });

  return (
    <section className="home-hero home-hero--photo" ref={heroRef}>
      <div
        className="home-hero__bg"
        style={{ backgroundImage: "url('/images/portfolio/Tinton Falls, NJ 1.8MW.jpg')" }}
        aria-hidden="true"
        ref={bgRef}
      />
      <div className="home-hero__overlay" aria-hidden="true" />
      <div className="home-hero__orb home-hero__orb--a" aria-hidden="true" />
      <div className="home-hero__orb home-hero__orb--b" aria-hidden="true" />
      <div className="home-hero__content" ref={contentRef}>
        <div className="container">
          <div className="hero-meta">
            <span className="hero-meta-label" ref={eyebrowRef}>
              Commercial &amp; Industrial Solar
            </span>
          </div>

          <div className="hero-grid">
            <h1 className="hero-headline" ref={attachHeadline}>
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
                <Link
                  to="/contact-us"
                  className="btn btn-yellow btn-bracket btn-lg btn-aura"
                  ref={ctaYellowRef}
                >
                  Get in Touch
                </Link>
                <Link
                  to="/about-us"
                  className="btn btn-ghost btn-lg"
                  ref={ctaGhostRef}
                >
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
