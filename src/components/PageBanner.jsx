import { useScrubHero } from '../lib/scroll/useScrubHero.js';
import { useSplitWords } from '../lib/scroll/useSplitWords.js';
import { useScrollReveal } from '../lib/scroll/useScrollReveal.js';
import { mergeRefs } from '../lib/scroll/mergeRefs.js';

/**
 * Brutalist page banner: mono metadata row, oversized condensed display
 * title, supporting lead on the right. Optional hero image below.
 *
 * Scroll behavior: the hero pins-then-fades via `useScrubHero` (background
 * scale + blur, content lift + fade, headline words lifted away word by
 * word). The optional bottom hero image gets a clip-reveal as it enters.
 */
export default function PageBanner({
  image,
  title,
  eyebrow,
  index,
  children,
  showImage = true,
  bgImage,
}) {
  const splitRef = useSplitWords();
  const { heroRef, bgRef, contentRef, headlineRef } = useScrubHero();
  const imageRef = useScrollReveal({ variant: 'clipReveal', delay: 0.1 });
  const attachHeadline = mergeRefs(splitRef, headlineRef);

  return (
    <div
      className={`main-img-part${bgImage ? ' main-img-part--photo' : ''}`}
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
                  {eyebrow}
                </span>
              )}
              <h1 ref={attachHeadline}>{title}</h1>
            </div>
            {children && <div className="banner-lead">{children}</div>}
          </div>
          {showImage && image && (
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
