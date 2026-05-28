import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from './gsap.js';

/**
 * Animates the numeric prefix of a text value (e.g. "15+", "9K+", "60MW",
 * "300+") from 0 to its target when the element enters view. Pure-string
 * values like "NJ/NY/CA" or "Multi" are left as-is. The element's
 * `textContent` is rewritten on every frame; the original text is preserved
 * as the final state.
 */
export function useCounter(value, { duration = 1.6, delay = 0 } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const str = String(value ?? '');
    const match = str.match(/^([0-9]+(?:\.[0-9]+)?)(.*)$/);
    if (!match) {
      el.textContent = str;
      return;
    }
    const target = parseFloat(match[1]);
    const suffix = match[2] || '';
    const decimals = (match[1].split('.')[1] || '').length;

    if (prefersReducedMotion()) {
      el.textContent = str;
      return;
    }

    el.textContent = `0${suffix}`;

    const obj = { n: 0 };

    const ctx = gsap.context(() => {
      gsap.to(obj, {
        n: target,
        duration,
        delay,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          once: true,
        },
        onUpdate: () => {
          el.textContent = `${obj.n.toFixed(decimals)}${suffix}`;
        },
        onComplete: () => {
          el.textContent = str;
        },
      });
    }, el);

    return () => ctx.revert();
  }, [value, duration, delay]);

  return ref;
}
