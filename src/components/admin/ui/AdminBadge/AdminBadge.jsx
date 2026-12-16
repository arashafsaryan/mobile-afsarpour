import styles from './AdminBadge.module.css';

/** Small status label used across tables, previews and details. */
export default function AdminBadge({
  children,
  tone = 'neutral',
  size = 'md',
  dot = false,
  icon = null,
  className = '',
}) {
  const classes = [
    styles.badge,
    styles[tone] || styles.neutral,
    size === 'sm' ? styles.sm : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <span className={classes}>
      {dot ? <span className={styles.dot} aria-hidden="true" /> : null}
      {icon}
      {children}
    </span>
  );
}
