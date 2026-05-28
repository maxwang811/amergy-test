import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger, prefersReducedMotion } from './gsap.js';

/**
 * Pins a section while a list of steps advances. Each `.fx-step` enters with
 * a horizontal slide + fade, and a sticky giant numeral (`.fx-step-marker`)
 * scrolls vertically through stacked numerals — one per step — so the active
 * number is centered while the panel is pinned.
 *
 * Disabled below the `minWidth` (default 992px) to keep mobile native and
 * skipped entirely under prefers-reduced-motion.
 */
export function usePinnedSequence({ minWidth = 992 } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) return;

    let ctx;

    const setup = () => {
      if (ctx) {
        ctx.revert();
        ctx = null;
      }
      if (window.innerWidth < minWidth) return;

      const steps = Array.from(el.querySelectorAll('.fx-step'));
      if (steps.length === 0) return;

      const marker = el.querySelector('.fx-step-marker');
      const markerInner = marker ? marker.querySelector('.fx-step-marker__inner') : null;

      ctx = gsap.context(() => {
        const stepLen = 1 / steps.length;

        gsap.set(steps, { opacity: 0, x: 64 });
        gsap.set(steps[0], { opacity: 1, x: 0 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: 'top top+=64',
            end: () => `+=${window.innerHeight * steps.length * 0.9}`,
            scrub: 0.5,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        steps.forEach((step, i) => {
          if (i === 0) return;
          const prev = steps[i - 1];
          const at = stepLen * i;
          tl.to(prev, { opacity: 0, x: -64, duration: stepLen, ease: 'power2.inOut' }, at - stepLen * 0.4);
          tl.fromTo(step, { opacity: 0, x: 64 }, { opacity: 1, x: 0, duration: stepLen, ease: 'power2.out' }, at);
        });

        if (markerInner) {
          tl.fromTo(
            markerInner,
            { yPercent: 0 },
            { yPercent: -100 * (steps.length - 1) / steps.length, duration: 1, ease: 'none' },
            0
          );
        }
      }, el);
    };

    setup();
    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('resize', onResize);
      if (ctx) ctx.revert();
    };
  }, [minWidth]);

  return ref;
}
