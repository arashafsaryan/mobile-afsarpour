/**
 * Motion + layout constants shared by animated components.
 * Keeps timing consistent across the whole experience.
 */
export const motionTokens = {
  ease: [0.16, 1, 0.3, 1],
  duration: 0.7,
  stagger: 0.09,
};

export const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: motionTokens.duration, ease: motionTokens.ease },
  },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.9, ease: motionTokens.ease } },
};

export const scaleReveal = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.85, ease: motionTokens.ease },
  },
};

export const staggerParent = {
  hidden: {},
  visible: { transition: { staggerChildren: motionTokens.stagger, delayChildren: 0.08 } },
};

export const viewportOnce = { once: true, amount: 0.25 };
