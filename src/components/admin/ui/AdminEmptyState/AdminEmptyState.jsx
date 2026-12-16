import { Inbox } from 'lucide-react';
import styles from './AdminEmptyState.module.css';

/** Friendly empty state with an optional action. */
export default function AdminEmptyState({
  icon = null,
  title,
  description = null,
  action = null,
  compact = false,
}) {
  return (
    <div className={`${styles.empty} ${compact ? styles.compact : ''}`}>
      <span className={styles.iconWrap} aria-hidden="true">
        {icon || <Inbox size={24} strokeWidth={1.6} />}
      </span>
      <h3 className={styles.title}>{title}</h3>
      {description ? <p className={styles.description}>{description}</p> : null}
      {action ? <div className={styles.action}>{action}</div> : null}
    </div>
  );
}
