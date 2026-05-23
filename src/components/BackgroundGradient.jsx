import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

/**
 * Cinematic gradient layer. Renders 2–3 large blurred cyan/green radial blobs
 * behind the page content and softly parallaxes them on scroll.
 *
 * Designed to be the first child of <main> so it sits beneath every section.
 * `variant` lets pages choose a slightly different blob arrangement.
 */
export default function BackgroundGradient({ variant = 'home' }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();

  // Lazy parallax — only the deepest blob drifts noticeably.
  const yA = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -180]);
  const yB = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 120]);
  const yC = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -60]);

  const config = LAYOUTS[variant] || LAYOUTS.home;

  return (
    <div ref={ref} className="bg-gradient-layer" aria-hidden="true">
      {/* Outer wrappers carry the scroll-linked parallax; inner spans get the
          ambient CSS drift animation. Composing two transform sources keeps
          both effects independent. */}
      <motion.span className="bg-blob-wrap" style={{ y: yA, ...config.cyan }}>
        <span className="bg-blob bg-blob-cyan" />
      </motion.span>
      <motion.span className="bg-blob-wrap" style={{ y: yB, ...config.green }}>
        <span className="bg-blob bg-blob-green" />
      </motion.span>
      {config.amber && (
        <motion.span className="bg-blob-wrap" style={{ y: yC, ...config.amber }}>
          <span className="bg-blob bg-blob-amber" />
        </motion.span>
      )}
    </div>
  );
}

const LAYOUTS = {
  home: {
    cyan:  { top: '-10vh', left: '-12vw', width: '60vw', height: '60vw' },
    green: { top: '40vh',  right: '-10vw', width: '52vw', height: '52vw' },
    amber: { top: '120vh', left: '30vw',  width: '40vw', height: '40vw', opacity: 0.45 },
  },
  page: {
    cyan:  { top: '-14vh', left: '-10vw', width: '55vw', height: '55vw' },
    green: { top: '60vh',  right: '-12vw', width: '48vw', height: '48vw' },
  },
  contact: {
    cyan:  { top: '-8vh',  right: '-8vw',  width: '50vw', height: '50vw' },
    green: { top: '70vh',  left: '-10vw',  width: '46vw', height: '46vw' },
  },
  news: {
    cyan:  { top: '-12vh', left: '-12vw', width: '50vw', height: '50vw' },
    green: { top: '80vh',  right: '-10vw', width: '44vw', height: '44vw' },
  },
};
