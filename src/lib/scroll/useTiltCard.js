import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from './gsap.js';

/**
 * Subtle 3D tilt that follows the cursor across a card. Caps at `max` degrees
 * on each axis to stay tasteful with the brutalist aesthetic. Adds a CSS var
 * `--tilt-glare` (0 → 1) so styles can paint a soft glare layer.
 *
 * Disabled on coarse pointers and under prefers-reduced-motion.
 */
export function useTiltCard({
  max = 5,
  perspective = 900,
  glare = true,
  scale = 1.01,
} = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) return;
    if (typeof window === 'undefined' || !window.matchMedia) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    el.style.transformStyle = 'preserve-3d';
    el.style.perspective = `${perspective}px`;
    if (glare) el.style.setProperty('--tilt-glare', '0');

    const setRX = gsap.quickTo(el, 'rotationX', { duration: 0.6, ease: 'power3.out' });
    const setRY = gsap.quickTo(el, 'rotationY', { duration: 0.6, ease: 'power3.out' });
    const setS  = gsap.quickTo(el, 'scale',     { duration: 0.6, ease: 'power3.out' });

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width;  // 0..1
      const ny = (e.clientY - rect.top)  / rect.height; // 0..1
      const rx = (0.5 - ny) * max * 2;
      const ry = (nx - 0.5) * max * 2;
      setRX(rx);
      setRY(ry);
      if (glare) {
        const intensity = 1 - Math.min(1, Math.hypot(nx - 0.5, ny - 0.5) * 2);
        el.style.setProperty('--tilt-glare', intensity.toFixed(3));
        el.style.setProperty('--tilt-x', `${(nx * 100).toFixed(1)}%`);
        el.style.setProperty('--tilt-y', `${(ny * 100).toFixed(1)}%`);
      }
    };

    const onEnter = () => {
      setS(scale);
    };

    const onLeave = () => {
      setRX(0);
      setRY(0);
      setS(1);
      if (glare) el.style.setProperty('--tilt-glare', '0');
    };

    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseenter', onEnter);
    el.addEventListener('mouseleave', onLeave);

    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseenter', onEnter);
      el.removeEventListener('mouseleave', onLeave);
      gsap.set(el, { clearProps: 'rotationX,rotationY,scale,transformPerspective' });
      el.style.transformStyle = '';
      el.style.perspective = '';
      if (glare) {
        el.style.removeProperty('--tilt-glare');
        el.style.removeProperty('--tilt-x');
        el.style.removeProperty('--tilt-y');
      }
    };
  }, [max, perspective, glare, scale]);

  return ref;
}
