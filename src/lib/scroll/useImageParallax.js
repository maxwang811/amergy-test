import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from './gsap.js';

/**
 * Gentle vertical parallax for image blocks. Translates the element by
 * ±strength% as it passes through the viewport. Strength is conservative
 * by default (10%) so it never reveals the edge of a `background-size: cover`
 * image. Pair with `overflow: hidden` on the wrapper, or use the `inner`
 * option to apply the transform to a nested element instead.
 */
export function useImageParallax({ strength = 10, inner = false } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const target = inner ? el.firstElementChild || el : el;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        target,
        { yPercent: -strength },
        {
          yPercent: strength,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [strength, inner]);

  return ref;
}
