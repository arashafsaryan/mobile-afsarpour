import Link from 'next/link';
import { Loader2 } from 'lucide-react';
import styles from './AdminButton.module.css';

/**
 * Shared admin button. Renders a button, an internal Next.js link, or an
 * external link when `href` is provided.
 */
export default function AdminButton({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  icon = null,
  iconAfter = null,
  fullWidth = false,
  className = '',
  href = null,
  type = 'button',
  disabled = false,
  ...rest
}) {
  const classes = [
    styles.button,
    styles[variant] || styles.primary,
    size === 'sm' ? styles.sm : '',
    size === 'lg' ? styles.lg : '',
    fullWidth ? styles.fullWidth : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      {loading ? (
        <Loader2 size={16} className={styles.spinner} aria-hidden="true" />
      ) : (
        icon
      )}
      <span>{children}</span>
      {!loading && iconAfter ? iconAfter : null}
    </>
  );

  if (href) {
    const isExternal = /^(https?:|mailto:|tel:)/.test(href);
    if (isExternal) {
      return (
        <a href={href} className={classes} {...rest}>
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...rest}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {content}
    </button>
  );
}
