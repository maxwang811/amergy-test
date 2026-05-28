import { useEffect, useRef } from 'react';

/**
 * Scroll-driven CSS variable writer for the page hero.
 *
 * Returns a ref. While the referenced element is in view, the hook writes a
 * `--hero-progress` custom property (0 → 1) representing how far the element
 * has been scrolled past its own height. CSS uses that variable to drive
 * transform / opacity parallax on the hero background and content layers.
 *
 * Animation runs on the compositor (transform + opacity). The scroll listener
 * is passive and updates are RAF-throttled. Respects `prefers-reduced-motion`.
 */
export function useHeroParallax() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === 'undefined') return;

    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mql.matches) {
      el.style.setProperty('--hero-progress', '0');
      return;
    }

    let frame = 0;
    let lastProgress = -1;

    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight || window.innerHeight;
      const raw = -rect.top / total;
      const progress = raw < 0 ? 0 : raw > 1 ? 1 : raw;
      if (Math.abs(progress - lastProgress) < 0.001) return;
      lastProgress = progress;
      el.style.setProperty('--hero-progress', progress.toFixed(4));
    };

    const schedule = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return ref;
}
