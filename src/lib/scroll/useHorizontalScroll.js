import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger, prefersReducedMotion } from './gsap.js';

/**
 * Pins a section and translates its `.h-track` child horizontally tied to
 * scroll. Disabled below `minWidth` (so mobile keeps a normal vertical
 * stack) and under `prefers-reduced-motion`.
 */
export function useHorizontalScroll({ minWidth = 992 } = {}) {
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

      const track = el.querySelector('.h-track');
      if (!track) return;

      ctx = gsap.context(() => {
        const overflow = () =>
          Math.max(0, track.scrollWidth - el.clientWidth + 48);

        gsap.to(track, {
          x: () => -overflow(),
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top top+=64',
            end: () => `+=${overflow() + window.innerHeight * 0.4}`,
            scrub: 0.4,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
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
