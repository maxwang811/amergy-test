import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from './gsap.js';

/**
 * Orchestrates a "mixed" reveal across a list of children so adjacent cards
 * in the same grid don't all animate identically. Targets `.fx-item`
 * descendants of the ref'd container and applies a round-robin recipe to
 * each one, all sharing the same ScrollTrigger.
 *
 * Default recipes deliberately combine clip-mask, blur, slide, and rise —
 * tuned for the cinematic-but-mechanical Amergy aesthetic.
 *
 *   const gridRef = useRevealMix({
 *     variants: ['clipReveal', 'blurIn', 'risingTide'],
 *     stagger: 0.12,
 *   });
 */
const RECIPES = {
  fadeUp: {
    from: { opacity: 0, y: 40 },
    to:   { opacity: 1, y: 0, duration: 1.0, ease: 'power3.out' },
  },
  blurIn: {
    from: { opacity: 0, filter: 'blur(18px)', y: 16 },
    to:   { opacity: 1, filter: 'blur(0px)', y: 0, duration: 1.3, ease: 'expo.out' },
  },
  clipReveal: {
    from: { opacity: 0, clipPath: 'inset(0 100% 0 0)', y: 0 },
    to:   { opacity: 1, clipPath: 'inset(0 0% 0 0)', duration: 1.2, ease: 'power4.out' },
  },
  risingTide: {
    from: { opacity: 0, y: 80, filter: 'blur(6px)' },
    to:   { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.5, ease: 'expo.out' },
  },
  scaleIn: {
    from: { opacity: 0, scale: 0.92, y: 24 },
    to:   { opacity: 1, scale: 1, y: 0, duration: 1.0, ease: 'power3.out' },
  },
  slideLeft: {
    from: { opacity: 0, x: 64 },
    to:   { opacity: 1, x: 0, duration: 1.1, ease: 'power3.out' },
  },
  slideRight: {
    from: { opacity: 0, x: -64 },
    to:   { opacity: 1, x: 0, duration: 1.1, ease: 'power3.out' },
  },
  unfold: {
    from: { opacity: 0, scaleY: 0, filter: 'blur(6px)' },
    to:   { opacity: 1, scaleY: 1, filter: 'blur(0px)', duration: 1.2, ease: 'power4.out' },
  },
};

export function useRevealMix({
  variants = ['clipReveal', 'blurIn', 'risingTide'],
  stagger = 0.12,
  delay = 0,
  start = 'top 85%',
  once = true,
} = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const items = Array.from(el.querySelectorAll('.fx-item'));
    if (items.length === 0) return;

    if (prefersReducedMotion()) {
      el.classList.add('fx-armed', 'is-in');
      gsap.set(items, { clearProps: 'all', opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      el.classList.add('fx-armed');
      const baseTrigger = {
        trigger: el,
        start,
        toggleActions: once ? 'play none none none' : 'play reverse play reverse',
        onEnter: () => el.classList.add('is-in'),
      };

      items.forEach((item, i) => {
        const recipe = RECIPES[variants[i % variants.length]] || RECIPES.fadeUp;
        if (recipe.transformOrigin) item.style.transformOrigin = recipe.transformOrigin;
        gsap.fromTo(
          item,
          recipe.from,
          {
            ...recipe.to,
            delay: delay + i * stagger,
            scrollTrigger: baseTrigger,
          }
        );
      });
    }, el);

    return () => ctx.revert();
  }, [variants, stagger, delay, start, once]);

  return ref;
}
