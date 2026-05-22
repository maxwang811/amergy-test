import { useEffect, useRef } from 'react';

/**
 * Tiny IntersectionObserver hook used to fade-and-rise sections into view.
 * Attach `ref={useReveal()}` to any element that already carries the
 * `.reveal` utility class — it will toggle `.is-in` once the element
 * crosses the viewport threshold and then disconnect.
 *
 * Respects `prefers-reduced-motion` via the .reveal CSS rules.
 */
export function useReveal(threshold = 0.12) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      el.classList.add('is-in');
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-in');
          io.disconnect();
        }
      },
      { threshold, rootMargin: '0px 0px -8% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return ref;
}
