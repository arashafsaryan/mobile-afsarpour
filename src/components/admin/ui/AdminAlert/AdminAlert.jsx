'use client';

import { AlertCircle, CheckCircle2, Info, X, AlertTriangle } from 'lucide-react';
import styles from './AdminAlert.module.css';

const ICONS = {
  info: Info,
  success: CheckCircle2,
  warning: AlertTriangle,
  danger: AlertCircle,
};

/** Inline feedback message for success, info, warning and error states. */
export default function AdminAlert({
  tone = 'info',
  title = null,
  children,
  onDismiss = null,
  dismissLabel = 'بستن پیام',
  className = '',
}) {
  const Icon = ICONS[tone] || Info;
  const assertive = tone === 'danger' || tone === 'warning';

  return (
    <div
      className={`${styles.alert} ${styles[tone] || styles.info} ${className}`}
      role={assertive ? 'alert' : 'status'}
    >
      <Icon size={18} strokeWidth={1.9} className={styles.icon} aria-hidden="true" />
      <div className={styles.content}>
        {title ? <p className={styles.title}>{title}</p> : null}
        {children ? <div className={styles.message}>{children}</div> : null}
      </div>
      {onDismiss ? (
        <button
          type="button"
          className={styles.dismiss}
          onClick={onDismiss}
          aria-label={dismissLabel}
        >
          <X size={15} strokeWidth={2} aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}
