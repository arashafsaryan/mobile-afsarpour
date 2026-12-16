import styles from './AdminCard.module.css';

/** White surface card with consistent radius, border and shadow. */
export default function AdminCard({
  children,
  className = '',
  padding = 'md',
  as: Tag = 'div',
  ...rest
}) {
  const classes = [
    styles.card,
    padding === 'none' ? styles.paddingNone : '',
    padding === 'sm' ? styles.paddingSm : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Tag className={classes} {...rest}>
      {children}
    </Tag>
  );
}
