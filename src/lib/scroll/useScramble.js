import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from './gsap.js';

const GLYPHS = '!<>-_\\/[]{}=+*^?#0123456789ABCDEF';

/**
 * Character-randomize effect that "settles" each letter to the element's
 * target text. Triggered on viewport entry. Preserves spaces / non-printable
 * characters and leaves the original text intact under reduced-motion.
 *
 *   const ref = useScramble({ duration: 0.9 });
 *   return <span ref={ref}>2026-05-28</span>;
 */
export function useScramble({
  duration = 0.9,
  delay = 0,
  start = 'top 85%',
  once = true,
} = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const finalText = el.textContent || '';
    if (!finalText.trim()) return;

    if (prefersReducedMotion()) {
      el.textContent = finalText;
      return;
    }

    const ctx = gsap.context(() => {
      const state = { progress: 0 };
      const len = finalText.length;
      const seedDelays = Array.from({ length: len }, () => Math.random() * 0.3);

      const render = (p) => {
        let out = '';
        for (let i = 0; i < len; i++) {
          const ch = finalText[i];
          if (ch === ' ' || ch === '\n' || ch === '\t') {
            out += ch;
            continue;
          }
          const local = (p - seedDelays[i]) / (1 - seedDelays[i]);
          if (local >= 1) {
            out += ch;
          } else if (local <= 0) {
            out += GLYPHS[(Math.random() * GLYPHS.length) | 0];
          } else {
            out += GLYPHS[(Math.random() * GLYPHS.length) | 0];
          }
        }
        el.textContent = out;
      };

      render(0);

      gsap.to(state, {
        progress: 1,
        duration,
        delay,
        ease: 'none',
        scrollTrigger: { trigger: el, start, once },
        onUpdate: () => render(state.progress),
        onComplete: () => { el.textContent = finalText; },
      });
    }, el);

    return () => {
      ctx.revert();
      el.textContent = finalText;
    };
  }, [duration, delay, start, once]);

  return ref;
}
