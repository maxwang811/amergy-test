import { useReveal } from '../lib/useReveal.js';
import { useHeroParallax } from '../lib/useHeroParallax.js';

/**
 * Brutalist page banner: mono metadata row, oversized condensed display
 * title, supporting lead on the right. Optional hero image below.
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
  const introRef = useReveal();
  const imageRef = useReveal();
  const heroRef = useHeroParallax();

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
          />
          <div className="main-img-overlay" aria-hidden="true" />
        </>
      )}
      <div className="main-img main-img-content">
        <div className="over" />
        <div className="container">
          <div className="main-text-part reveal" ref={introRef}>
            <div className="main-text-left">
              {(eyebrow || index) && (
                <span className="eyebrow">
                  {index && <span className="banner-index">{index}</span>}
                  {index && eyebrow && <span className="banner-sep"> // </span>}
                  {eyebrow}
                </span>
              )}
              <h1>{title}</h1>
            </div>
            {children && <div className="banner-lead">{children}</div>}
          </div>
          {showImage && image && (
            <div
              className="main-hero-image reveal reveal-delay-1"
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
