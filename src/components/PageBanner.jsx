import { useScrubHero } from '../lib/scroll/useScrubHero.js';
import { useSplitWords } from '../lib/scroll/useSplitWords.js';
import { useScrollReveal } from '../lib/scroll/useScrollReveal.js';
import { useScramble } from '../lib/scroll/useScramble.js';
import { useTypewriter } from '../lib/scroll/useTypewriter.js';
import { useDrawSVG } from '../lib/scroll/useDrawSVG.js';
import { mergeRefs } from '../lib/scroll/mergeRefs.js';

/**
 * Brutalist page banner: mono metadata row, oversized condensed display
 * title, supporting lead on the right. Optional hero image below.
 *
 * Cinematic variants are selected per page so the site stops feeling like
 * a single hero template:
 *
 *   heroVariant   = 'parallax' | 'unmask' | 'drift' | 'breathe' | 'clipExit'
 *   headlineVariant (entry done by useScrubHero) — see useScrubHero docs
 *   accent        = 'none' | 'line' | 'brackets' | 'mosaic'
 *     - 'line'      : yellow hairline that draws beneath the eyebrow
 *     - 'brackets'  : SVG bracket frames around the headline that draw open
 *     - 'mosaic'    : 3-tile image collage that flies in from edges
 *   eyebrowEffect = 'none' | 'typewriter' | 'scramble'
 */
export default function PageBanner({
  image,
  title,
  eyebrow,
  index,
  children,
  showImage = true,
  bgImage,
  heroVariant = 'parallax',
  accent = 'none',
  eyebrowEffect = 'none',
  mosaicImages,
  scrub = true,
}) {
  const splitRef = useSplitWords();
  const { heroRef, bgRef, contentRef, headlineRef } = useScrubHero({ variant: heroVariant, scrub });
  const imageRef = useScrollReveal({ variant: 'clipReveal', delay: 0.1 });
  const attachHeadline = mergeRefs(splitRef, headlineRef);

  const typewriterRef = useTypewriter({ speed: 22, delay: 0.25 });
  const scrambleRef = useScramble({ duration: 1.0, delay: 0.2 });
  const lineRef = useDrawSVG({ duration: 1.2, delay: 0.6, start: 'top 90%' });
  const bracketsRef = useDrawSVG({ duration: 1.4, delay: 0.4, start: 'top 90%' });

  const eyebrowRef =
    eyebrowEffect === 'typewriter'
      ? typewriterRef
      : eyebrowEffect === 'scramble'
        ? scrambleRef
        : null;

  return (
    <div
      className={`main-img-part main-img-part--${heroVariant}${bgImage ? ' main-img-part--photo' : ''}${accent !== 'none' ? ` main-img-part--accent-${accent}` : ''}`}
      ref={heroRef}
    >
      {bgImage && (
        <>
          <div
            className="main-img-bg"
            style={{ backgroundImage: `url('${bgImage}')` }}
            aria-hidden="true"
            ref={bgRef}
          />
          <div className="main-img-overlay" aria-hidden="true" />
        </>
      )}
      <div className="main-img main-img-content" ref={contentRef}>
        <div className="over" />
        <div className="container">
          <div className="main-text-part">
            <div className="main-text-left">
              {(eyebrow || index) && (
                <span className="eyebrow">
                  {index && <span className="banner-index">{index}</span>}
                  {index && eyebrow && <span className="banner-sep"> // </span>}
                  {eyebrow && (
                    <span className="banner-eyebrow-text" ref={eyebrowRef}>
                      {eyebrow}
                    </span>
                  )}
                </span>
              )}

              {accent === 'line' && (
                <svg
                  className="banner-accent-line"
                  viewBox="0 0 200 2"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  ref={lineRef}
                >
                  <line x1="0" y1="1" x2="200" y2="1" stroke="#F5C518" strokeWidth="1.5" />
                </svg>
              )}

              {accent === 'brackets' ? (
                <span className="banner-headline-wrap" ref={bracketsRef}>
                  <svg className="banner-bracket banner-bracket--left" viewBox="0 0 24 100" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M22 2 L4 2 L4 98 L22 98" stroke="#F5C518" strokeWidth="1.5" fill="none" />
                  </svg>
                  <h1 ref={attachHeadline}>{title}</h1>
                  <svg className="banner-bracket banner-bracket--right" viewBox="0 0 24 100" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M2 2 L20 2 L20 98 L2 98" stroke="#F5C518" strokeWidth="1.5" fill="none" />
                  </svg>
                </span>
              ) : (
                <h1 ref={attachHeadline}>{title}</h1>
              )}
            </div>
            {children && <div className="banner-lead">{children}</div>}
          </div>

          {accent === 'mosaic' && mosaicImages && (
            <BannerMosaic images={mosaicImages} title={title} />
          )}

          {accent !== 'mosaic' && showImage && image && (
            <div
              className="main-hero-image"
              ref={imageRef}
              style={{ backgroundImage: `url('${image}')` }}
              role="img"
              aria-label={title}
            />
          )}
        </div>
      </div>
    </div>
  );
}

function BannerMosaic({ images, title }) {
  const aRef = useScrollReveal({ variant: 'slideRight', distance: 60, delay: 0.1 });
  const bRef = useScrollReveal({ variant: 'slideLeft',  distance: 60, delay: 0.2 });
  const cRef = useScrollReveal({ variant: 'scaleIn',    distance: 0,  delay: 0.3 });

  return (
    <div className="banner-mosaic" role="img" aria-label={title}>
      <div
        className="banner-mosaic__tile banner-mosaic__tile--a"
        style={{ backgroundImage: `url('${images[0]}')` }}
        ref={aRef}
      />
      <div
        className="banner-mosaic__tile banner-mosaic__tile--b"
        style={{ backgroundImage: `url('${images[1] || images[0]}')` }}
        ref={bRef}
      />
      <div
        className="banner-mosaic__tile banner-mosaic__tile--c"
        style={{ backgroundImage: `url('${images[2] || images[0]}')` }}
        ref={cRef}
      />
    </div>
  );
}
