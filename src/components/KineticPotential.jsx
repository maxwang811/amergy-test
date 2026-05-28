import { useScrollReveal } from '../lib/scroll/useScrollReveal.js';
import { useImageParallax } from '../lib/scroll/useImageParallax.js';

export default function KineticPotential() {
  const cardRef = useScrollReveal({ variant: 'clipReveal', distance: 0 });
  const imgWrapRef = useImageParallax({ strength: 8, inner: true });

  return (
    <section className="kinetic-potential">
      <div className="container">
        <article className="kinetic-card reveal" ref={cardRef}>
          <div className="kinetic-card__image-wrap" ref={imgWrapRef}>
            <div
              className="kinetic-card__image"
              style={{
                backgroundImage: "url('/images/portfolio/commercial_main.jpg')",
              }}
              role="img"
              aria-label="Solar engineering installation"
            />
          </div>
          <div className="kinetic-card__meta">
            <div className="kinetic-card__meta-left">
              <h3 className="kinetic-card__title">Solar Potential</h3>
            </div>
            <p className="kinetic-card__copy">
              Engineering, financing, and operations — combined into a single
              turnkey delivery model for commercial and industrial sites.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
