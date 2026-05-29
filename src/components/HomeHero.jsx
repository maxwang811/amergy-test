import { Link } from 'react-router-dom';
import { useEffect, useRef } from 'react';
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

  // #region agent log
  useEffect(() => {
    const HERO_SRC = '/images/portfolio/Tinton Falls, NJ 1.8MW.jpg';
    const t0 = performance.now();
    const log = (message, data) => {
      try {
        fetch('http://127.0.0.1:7777/ingest/a41b0ce4-5810-49fc-a7b1-b390173e27d2', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'X-Debug-Session-Id': '05ab9a' },
          body: JSON.stringify({ sessionId: '05ab9a', runId: 'post-fix', hypothesisId: 'H2', location: `HomeHero.jsx:${message}`, message, data, timestamp: Date.now() }),
        }).catch(() => {});
      } catch (_) {}
    };
    const img = new Image();
    img.onload = () => log('hero-img-load', {
      ms: Math.round(performance.now() - t0),
      complete: img.complete,
      naturalWidth: img.naturalWidth,
      naturalHeight: img.naturalHeight,
      cachedInstant: Math.round(performance.now() - t0) < 5,
    });
    img.onerror = () => log('hero-img-error', { src: HERO_SRC });
    img.src = HERO_SRC;
  }, []);
  // #endregion

  // #region agent log
  const yellowProbe = useRef(null);
  const setYellow = (node) => {
    yellowProbe.current = node;
    if (typeof ctaYellowRef === 'function') ctaYellowRef(node);
    else if (ctaYellowRef) ctaYellowRef.current = node;
  };
  useEffect(() => {
    const el = yellowProbe.current;
    if (!el) return;
    const _dbgLog = (message, data) => {
      try {
        fetch('http://127.0.0.1:7777/ingest/a41b0ce4-5810-49fc-a7b1-b390173e27d2', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'X-Debug-Session-Id': 'b013e6' },
          body: JSON.stringify({ sessionId: 'b013e6', hypothesisId: 'H1/H3', location: `HomeHero.jsx:${message}`, message, data, timestamp: Date.now() }),
        }).catch(() => {});
      } catch (_) {}
    };
    const afterStyle = window.getComputedStyle(el, '::after');
    const beforeStyle = window.getComputedStyle(el, '::before');
    const btnStyle = window.getComputedStyle(el);
    _dbgLog('pseudo-snapshot', {
      classes: el.className,
      btnOverflow: btnStyle.overflow,
      btnPosition: btnStyle.position,
      btnText: (el.textContent || '').trim(),
      before: {
        content: beforeStyle.content,
        position: beforeStyle.position,
        display: beforeStyle.display,
        opacity: beforeStyle.opacity,
      },
      after: {
        content: afterStyle.content,
        position: afterStyle.position,
        display: afterStyle.display,
        inset: `${afterStyle.top}/${afterStyle.right}/${afterStyle.bottom}/${afterStyle.left}`,
        opacity: afterStyle.opacity,
        border: afterStyle.border,
      },
    });
  }, []);
  // #endregion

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

            <div className="hero-cta-row">
              <Link
                to="/contact-us"
                className="btn btn-purple btn-bracket btn-lg btn-aura"
                ref={setYellow}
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
    </section>
  );
}
