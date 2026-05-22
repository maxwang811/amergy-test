import { useReveal } from '../lib/useReveal.js';

/**
 * Apple-style page intro band: tiny gray eyebrow, large bold black title,
 * muted lead, optional rounded image card below.
 */
export default function PageBanner({ image, title, eyebrow, children, showImage = true }) {
  const introRef = useReveal();
  const imageRef = useReveal();

  return (
    <div className="main-img-part">
      <div className="main-img">
        <div className="over" />
        <div className="container">
          <div className="main-text-part reveal" ref={introRef}>
            {eyebrow && <span className="eyebrow">{eyebrow}</span>}
            <h1>{title}</h1>
            {children && <div>{children}</div>}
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
