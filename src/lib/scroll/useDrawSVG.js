import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from './gsap.js';

/**
 * Draws every <path>, <line>, <polyline>, <rect>, <circle>, <ellipse> inside
 * the target as a stroke that traces itself in via stroke-dasharray. Triggered
 * by ScrollTrigger when the element enters view.
 *
 * Works on the ref'd element if it's an <svg>; or set `selector` to scope to
 * a child container. Honours prefers-reduced-motion by skipping the animation.
 */
export function useDrawSVG({
  duration = 1.2,
  stagger = 0.08,
  delay = 0,
  ease = 'power2.out',
  start = 'top 85%',
  selector = 'path, line, polyline, rect, circle, ellipse',
  once = true,
} = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const targets = Array.from(el.querySelectorAll(selector));
    if (targets.length === 0) return;

    if (prefersReducedMotion()) return;

    const lengths = targets.map((t) => {
      try {
        return typeof t.getTotalLength === 'function' ? t.getTotalLength() : 0;
      } catch {
        return 0;
      }
    });

    targets.forEach((t, i) => {
      const len = lengths[i] || 1;
      t.style.strokeDasharray = `${len}`;
      t.style.strokeDashoffset = `${len}`;
    });

    const ctx = gsap.context(() => {
      gsap.to(targets, {
        strokeDashoffset: 0,
        duration,
        ease,
        stagger,
        delay,
        scrollTrigger: {
          trigger: el,
          start,
          once,
        },
      });
    }, el);

    return () => {
      ctx.revert();
      targets.forEach((t) => {
        t.style.strokeDasharray = '';
        t.style.strokeDashoffset = '';
      });
    };
  }, [duration, stagger, delay, ease, start, selector, once]);

  return ref;
}
