import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from './gsap.js';

/**
 * Letter-by-letter typewriter reveal with an optional blinking caret. Caches
 * the element's final textContent and types it back in on viewport entry.
 *
 *   const ref = useTypewriter({ speed: 22 });
 *   return <span className="hero-meta-label" ref={ref}>Commercial & Industrial Solar</span>;
 *
 * `speed` is characters per second.
 */
export function useTypewriter({
  speed = 28,
  delay = 0,
  caret = true,
  start = 'top 90%',
  once = true,
} = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const finalText = el.textContent || '';
    if (!finalText) return;

    if (prefersReducedMotion()) {
      el.textContent = finalText;
      return;
    }

    el.setAttribute('data-typewriter-final', finalText);
    if (caret) el.classList.add('has-caret');

    const ctx = gsap.context(() => {
      const len = finalText.length;
      const duration = Math.max(0.2, len / Math.max(1, speed));
      const state = { progress: 0 };

      el.textContent = '';

      gsap.to(state, {
        progress: 1,
        duration,
        delay,
        ease: 'none',
        scrollTrigger: { trigger: el, start, once },
        onUpdate: () => {
          const n = Math.max(0, Math.min(len, Math.round(state.progress * len)));
          el.textContent = finalText.slice(0, n);
        },
        onComplete: () => {
          el.textContent = finalText;
          if (caret) {
            setTimeout(() => el.classList.remove('has-caret'), 1400);
          }
        },
      });
    }, el);

    return () => {
      ctx.revert();
      el.textContent = finalText;
      el.removeAttribute('data-typewriter-final');
      el.classList.remove('has-caret');
    };
  }, [speed, delay, caret, start, once]);

  return ref;
}
