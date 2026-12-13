'use client';

import { motion, useReducedMotion } from 'framer-motion';

/** Subtle fade between routes. Re-mounts on navigation because it is a template. */
export default function Template({ children }) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: prefersReduced ? 0 : 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: prefersReduced ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
