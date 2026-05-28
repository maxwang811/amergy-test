import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Central GSAP + ScrollTrigger registration. Every scroll-driven hook in
 * `src/lib/scroll/` imports `gsap` and `ScrollTrigger` from this module so the
 * plugin is registered exactly once and shared defaults stay consistent.
 */

let registered = false;

function register() {
  if (registered || typeof window === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ ease: 'power3.out', duration: 0.9 });
  ScrollTrigger.config({ ignoreMobileResize: true });
  registered = true;
}

register();

export { gsap, ScrollTrigger };

export function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function killAllTriggers() {
  if (typeof window === 'undefined') return;
  ScrollTrigger.getAll().forEach((t) => t.kill());
}

export function refreshTriggers() {
  if (typeof window === 'undefined') return;
  ScrollTrigger.refresh();
}
