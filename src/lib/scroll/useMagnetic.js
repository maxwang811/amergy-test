import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from './gsap.js';

/**
 * Pointer-pull "magnetic" hover. The element drifts a few pixels toward the
 * cursor while it hovers within a soft radius, then springs back on leave.
 * Disabled on coarse pointers (touch) and under prefers-reduced-motion so the
 * effect only enhances precision pointing — never traps a tap target.
 *
 *   const ref = useMagnetic({ strength: 0.35 });
 *   return <a ref={ref} className="btn btn-yellow">…</a>;
 */
export function useMagnetic({
  strength = 0.3,
  radius = 120,
  scale = 1,
} = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) return;
    if (typeof window === 'undefined' || !window.matchMedia) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const setX = gsap.quickSetter(el, 'x', 'px');
    const setY = gsap.quickSetter(el, 'y', 'px');
    let raf = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const tick = () => {
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;
      setX(currentX);
      setY(currentY);
      if (Math.abs(targetX - currentX) > 0.02 || Math.abs(targetY - currentY) > 0.02) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);
      if (dist > radius) {
        targetX = 0;
        targetY = 0;
      } else {
        targetX = dx * strength;
        targetY = dy * strength;
      }
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onEnter = () => {
      if (scale !== 1) gsap.to(el, { scale, duration: 0.4, ease: 'power3.out' });
    };

    const onLeave = () => {
      targetX = 0;
      targetY = 0;
      if (scale !== 1) gsap.to(el, { scale: 1, duration: 0.5, ease: 'power3.out' });
      if (!raf) raf = requestAnimationFrame(tick);
    };

    el.addEventListener('mouseenter', onEnter);
    el.addEventListener('mouseleave', onLeave);
    window.addEventListener('mousemove', onMove);

    return () => {
      el.removeEventListener('mouseenter', onEnter);
      el.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('mousemove', onMove);
      if (raf) cancelAnimationFrame(raf);
      gsap.set(el, { clearProps: 'x,y,scale' });
    };
  }, [strength, radius, scale]);

  return ref;
}
