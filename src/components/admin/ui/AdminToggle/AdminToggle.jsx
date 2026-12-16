'use client';

import styles from './AdminToggle.module.css';

/** Accessible switch with a label and optional helper text. */
export default function AdminToggle({
  checked,
  onChange,
  label,
  description = null,
  disabled = false,
  id,
  tone = 'accent',
}) {
  return (
    <div className={`${styles.row} ${disabled ? styles.disabled : ''}`}>
      <div className={styles.text}>
        <span className={styles.label} id={id ? `${id}-label` : undefined}>
          {label}
        </span>
        {description ? <span className={styles.description}>{description}</span> : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={Boolean(checked)}
        aria-labelledby={id ? `${id}-label` : undefined}
        aria-label={id ? undefined : label}
        disabled={disabled}
        className={styles.switch}
        data-tone={tone}
        onClick={() => onChange?.(!checked)}
      >
        <span className={styles.thumb} aria-hidden="true" />
      </button>
    </div>
  );
}
