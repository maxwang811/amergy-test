import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from './gsap.js';

/**
 * Per-section reveal animation. Replaces the old IntersectionObserver-based
 * `useReveal`. Variants:
 *   - fadeUp      (default) — translate up 32px + fade in
 *   - fadeIn      — opacity only
 *   - slideLeft   — slide in from the right
 *   - slideRight  — slide in from the left
 *   - scaleIn     — fade + scale from 0.94
 *   - clipReveal  — clip-path mask sweep from left to right
 *   - blurIn      — opacity + filter blur(18px) → 0, expo.out (cinematic)
 *   - unfold      — scaleY 0 → 1 from top + soft blur
 *   - splitMask   — clip masks the element by half so the top lifts up and
 *                   the bottom drops down simultaneously (needs the split
 *                   helper applied to `.fx-split-mask`; falls back to fadeUp)
 *   - risingTide  — slow rise from y=80 with blur, expo.out 1.5s, cinematic
 *   - staggerWords — assumes useSplitWords already populated `.fx-word__inner`
 *                    children; lifts each word with stagger
 *
 * If the element (or its descendants) carry `.fx-item`, those children are
 * staggered instead of the root. Also toggles `.is-in` after the animation
 * starts, so legacy CSS that hides things via `.reveal` opacity still resolves.
 */
export function useScrollReveal({
  variant = 'fadeUp',
  stagger = 0.08,
  delay = 0,
  distance = 32,
  start = 'top 85%',
  once = true,
} = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = prefersReducedMotion();

    const ctx = gsap.context(() => {
      el.classList.add('fx-armed');

      if (reduced) {
        el.classList.add('is-in');
        gsap.set(el, { clearProps: 'all', opacity: 1 });
        gsap.set(el.querySelectorAll('.fx-item, .fx-word__inner'),
          { clearProps: 'all', opacity: 1 });
        return;
      }

      const items = el.querySelectorAll('.fx-item');
      const words = variant === 'staggerWords'
        ? el.querySelectorAll('.fx-word__inner')
        : null;
      const targets = words && words.length
        ? words
        : items.length
          ? items
          : [el];

      const baseTrigger = {
        trigger: el,
        start,
        toggleActions: once ? 'play none none none' : 'play reverse play reverse',
        onEnter: () => el.classList.add('is-in'),
      };

      switch (variant) {
        case 'fadeIn':
          gsap.from(targets, {
            opacity: 0,
            duration: 1,
            ease: 'power2.out',
            stagger,
            delay,
            scrollTrigger: baseTrigger,
          });
          break;

        case 'slideLeft':
          gsap.from(targets, {
            opacity: 0,
            x: distance * 1.6,
            duration: 1,
            ease: 'power3.out',
            stagger,
            delay,
            scrollTrigger: baseTrigger,
          });
          break;

        case 'slideRight':
          gsap.from(targets, {
            opacity: 0,
            x: -distance * 1.6,
            duration: 1,
            ease: 'power3.out',
            stagger,
            delay,
            scrollTrigger: baseTrigger,
          });
          break;

        case 'scaleIn':
          gsap.from(targets, {
            opacity: 0,
            y: distance * 0.7,
            scale: 0.94,
            duration: 1,
            ease: 'power3.out',
            stagger,
            delay,
            scrollTrigger: baseTrigger,
          });
          break;

        case 'clipReveal':
          gsap.from(targets, {
            opacity: 0,
            clipPath: 'inset(0 100% 0 0)',
            duration: 1.2,
            ease: 'power4.out',
            stagger,
            delay,
            scrollTrigger: baseTrigger,
          });
          break;

        case 'blurIn':
          gsap.from(targets, {
            opacity: 0,
            filter: 'blur(18px)',
            y: distance * 0.5,
            duration: 1.4,
            ease: 'expo.out',
            stagger,
            delay,
            scrollTrigger: baseTrigger,
          });
          break;

        case 'unfold':
          gsap.set(targets, { transformOrigin: '50% 0%' });
          gsap.from(targets, {
            opacity: 0,
            scaleY: 0,
            filter: 'blur(8px)',
            duration: 1.2,
            ease: 'power4.out',
            stagger,
            delay,
            scrollTrigger: baseTrigger,
          });
          break;

        case 'splitMask':
          gsap.from(targets, {
            opacity: 0,
            clipPath: 'inset(50% 0 50% 0)',
            y: distance * 0.4,
            filter: 'blur(4px)',
            duration: 1.3,
            ease: 'expo.out',
            stagger,
            delay,
            scrollTrigger: baseTrigger,
          });
          break;

        case 'risingTide':
          gsap.from(targets, {
            opacity: 0,
            y: 80,
            filter: 'blur(6px)',
            duration: 1.6,
            ease: 'expo.out',
            stagger: Math.max(stagger, 0.12),
            delay,
            scrollTrigger: baseTrigger,
          });
          break;

        case 'staggerWords':
          if (targets && targets.length) {
            gsap.from(targets, {
              yPercent: 110,
              rotate: 3,
              opacity: 0,
              duration: 1,
              ease: 'power4.out',
              stagger: Math.max(stagger * 0.45, 0.04),
              delay,
              scrollTrigger: baseTrigger,
            });
          } else {
            gsap.from(el, {
              opacity: 0,
              y: distance,
              duration: 1,
              ease: 'power3.out',
              delay,
              scrollTrigger: baseTrigger,
            });
          }
          break;

        case 'fadeUp':
        default:
          gsap.from(targets, {
            opacity: 0,
            y: distance,
            duration: 1,
            ease: 'power3.out',
            stagger,
            delay,
            scrollTrigger: baseTrigger,
          });
      }
    }, el);

    return () => ctx.revert();
  }, [variant, stagger, delay, distance, start, once]);

  return ref;
}
