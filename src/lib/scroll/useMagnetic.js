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

    // Disable the pointer-pull drift entirely (see tick()).
    const MAGNETIC_ENABLED = false;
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

    // #region agent log
    const _dbgTag = (el.textContent || '').trim().slice(0, 24);
    let _dbgMoveCount = 0;
    let _dbgInRangeCount = 0;
    const _dbgLog = (message, data) => {
      try {
        fetch('http://127.0.0.1:7777/ingest/a41b0ce4-5810-49fc-a7b1-b390173e27d2', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'X-Debug-Session-Id': 'b013e6' },
          body: JSON.stringify({ sessionId: 'b013e6', hypothesisId: 'H2/H4', location: `useMagnetic.js:${message}`, message, data, timestamp: Date.now() }),
        }).catch(() => {});
      } catch (_) {}
    };
    _dbgLog('mount', { tag: _dbgTag, strength, radius, scale });
    // #endregion

    const tick = () => {
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;
      // Magnetic pointer-pull disabled: it moved buttons toward the cursor even
      // when the pointer was only near (not over) the control, which read as the
      // button "running away" from the user.
      if (MAGNETIC_ENABLED) {
        setX(currentX);
        setY(currentY);
      }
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
      const inRange = dist <= radius;
      if (dist > radius) {
        targetX = 0;
        targetY = 0;
      } else {
        targetX = dx * strength;
        targetY = dy * strength;
      }
      if (!raf) raf = requestAnimationFrame(tick);
      // #region agent log
      _dbgMoveCount += 1;
      if (inRange) _dbgInRangeCount += 1;
      // Sample on entry to range, and every 12th in-range event so we don't spam.
      if (inRange && (_dbgInRangeCount === 1 || _dbgInRangeCount % 12 === 0)) {
        _dbgLog('in-range', { runId: 'post-fix', tag: _dbgTag, dist: Math.round(dist), radius, dx: Math.round(dx), dy: Math.round(dy), targetX: Math.round(targetX), targetY: Math.round(targetY), enabled: MAGNETIC_ENABLED, appliedTransform: el.style.transform || gsap.getProperty(el, 'x') + ',' + gsap.getProperty(el, 'y') });
      }
      // #endregion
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
