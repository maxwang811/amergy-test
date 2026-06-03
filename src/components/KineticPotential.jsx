import { useScrollReveal } from '../lib/scroll/useScrollReveal.js';
import { useImageParallax } from '../lib/scroll/useImageParallax.js';
import { useSplitWords } from '../lib/scroll/useSplitWords.js';
import { mergeRefs } from '../lib/scroll/mergeRefs.js';
import SectionDecor from './SectionDecor.jsx';

export default function KineticPotential() {
  const cardRef = useScrollReveal({ variant: 'clipReveal', distance: 0 });
  const imgWrapRef = useImageParallax({ strength: 8, inner: true });
  const titleSplit = useSplitWords();
  const titleReveal = useScrollReveal({ variant: 'splitMask', delay: 0.15 });
  const copyRef = useScrollReveal({ variant: 'blurIn', delay: 0.25 });

  return (
    <section className="kinetic-potential">
      <SectionDecor variant="rings" placement="top-left" />
      <div className="container">
        <article className="kinetic-card kinetic-card--breathe reveal" ref={cardRef}>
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
              <h3 className="kinetic-card__title" ref={mergeRefs(titleSplit, titleReveal)}>
                Solar Potential
              </h3>
            </div>
            <p className="kinetic-card__copy" ref={copyRef}>
              Engineering, financing, and operations — combined into a single
              turnkey delivery model for commercial and industrial sites.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
