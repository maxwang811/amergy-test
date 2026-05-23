import { motion } from 'framer-motion';
import { fadeUp, VIEWPORT } from '../lib/motion.js';

/**
 * Drop-in fade-up reveal for any section/block.
 * Usage: <Reveal as="section" className="foo">...</Reveal>
 *
 * `delay` (seconds) lets callers compose stacked entrances without needing
 * a parent stagger container.
 */
export default function Reveal({
  as = 'div',
  delay = 0,
  className = '',
  children,
  amount = 0.2,
  ...rest
}) {
  const Component = motion[as] || motion.div;

  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ ...VIEWPORT, amount }}
      variants={fadeUp}
      transition={{ delay }}
      {...rest}
    >
      {children}
    </Component>
  );
}
