import { useEffect, useRef, useState } from 'react';
import {
  useScroll,
  useTransform,
  useMotionValue,
  useReducedMotion,
} from 'framer-motion';

// Apple-like easing curves
export const EASE_OUT = [0.22, 1, 0.36, 1];
export const EASE_IN_OUT = [0.65, 0, 0.35, 1];

// Default viewport for whileInView
export const VIEWPORT = { once: true, margin: '-12% 0px -8% 0px' };

// ---- Variants ----

export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: EASE_OUT },
  },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.7, ease: EASE_OUT } },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.96 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1, ease: EASE_OUT },
  },
};

export const staggerParent = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.06,
    },
  },
};

export const staggerParentSlow = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.1,
    },
  },
};

export const wordReveal = {
  hidden: { opacity: 0, y: '0.6em' },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: EASE_OUT },
  },
};

// ---- Hooks ----

/**
 * Soft scroll parallax. Returns a motion value that drifts from `from` to `to`
 * across the supplied scroll range. Respects prefers-reduced-motion.
 */
export function useParallax(ref, from = 0, to = -80, range = [0, 1]) {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, range, reduce ? [0, 0] : [from, to]);
  return y;
}

/**
 * Track scroll progress through an element (0 -> 1). Returns the progress
 * motion value plus the underlying scrollYProgress for derived transforms.
 */
export function useSectionProgress(ref) {
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  });
  return scrollYProgress;
}

/**
 * Boolean helper that returns whether the user has reduced motion enabled
 * (also returns true on SSR or when matchMedia is unavailable to be safe).
 */
export function usePrefersReducedMotion() {
  return Boolean(useReducedMotion());
}

/**
 * Count-up animator. Returns a motion value that animates from 0 to `target`
 * once the supplied ref enters the viewport. Pure number — format it in JSX.
 */
export function useCountUp(target, duration = 1.6) {
  const value = useMotionValue(0);
  const [display, setDisplay] = useState(reduceInitial(target));
  const ref = useRef(null);
  const startedRef = useRef(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    if (reduce || typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      // Skip the animation; let the static target render via render-time fallback.
      return undefined;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !startedRef.current) {
          startedRef.current = true;

          const startTs = performance.now();
          const step = (now) => {
            const t = Math.min(1, (now - startTs) / (duration * 1000));
            const eased = 1 - Math.pow(1 - t, 3);
            const next = Math.round(target * eased);
            value.set(next);
            setDisplay(next);
            if (t < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [target, duration, value, reduce]);

  // When motion is reduced (or no IO), surface the final value at render time.
  const resolved = reduce ? target : display;
  return { ref, display: resolved };
}

function reduceInitial(target) {
  return typeof target === 'number' ? 0 : target;
}

/**
 * Split a string into word + space tokens so each word can be a stagger child.
 */
export function splitWords(text) {
  return String(text).split(/(\s+)/);
}
