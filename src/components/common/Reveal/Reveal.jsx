'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { viewportOnce } from '@/config/theme';

/** Scroll-triggered reveal wrapper used across all sections. */
export default function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
  as = 'div',
  once = true,
  amount = 0.2,
}) {
  const prefersReduced = useReducedMotion();
  const MotionTag = motion[as] || motion.div;

  if (prefersReduced) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ ...viewportOnce, amount, once }}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay }}
    >
      {children}
    </MotionTag>
  );
}
