'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import styles from './Button.module.css';

const MotionLink = motion(Link);

/** Shared action element: internal link, external link or button. */
export default function Button({
  children,
  href,
  external = false,
  variant = 'primary',
  size = 'md',
  icon = null,
  iconPosition = 'start',
  className = '',
  onClick,
  type = 'button',
  disabled = false,
  'aria-label': ariaLabel,
}) {
  const classes = `${styles.button} ${styles[variant]} ${styles[size]} ${className}`;
  const content = (
    <>
      {icon && iconPosition === 'start' ? <span className={styles.icon}>{icon}</span> : null}
      <span className={styles.label}>{children}</span>
      {icon && iconPosition === 'end' ? <span className={styles.icon}>{icon}</span> : null}
    </>
  );

  const motionProps = {
    whileHover: disabled ? undefined : { y: -2 },
    whileTap: disabled ? undefined : { scale: 0.98 },
    transition: { duration: 0.22, ease: [0.16, 1, 0.3, 1] },
  };

  if (href) {
    const externalProps = external
      ? { target: '_blank', rel: 'noopener noreferrer' }
      : {};
    return (
      <MotionLink
        href={href}
        className={classes}
        aria-label={ariaLabel}
        {...externalProps}
        {...motionProps}
      >
        {content}
      </MotionLink>
    );
  }

  return (
    <motion.button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      {...motionProps}
    >
      {content}
    </motion.button>
  );
}
