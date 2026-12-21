'use client';

import Link from 'next/link';
import styles from './Button.module.css';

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

  if (href) {
    const externalProps = external
      ? { target: '_blank', rel: 'noopener noreferrer' }
      : {};
    return (
      <Link
        href={href}
        className={classes}
        aria-label={ariaLabel}
        {...externalProps}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  );
}
