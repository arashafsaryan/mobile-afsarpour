'use client';

import { useId } from 'react';
import styles from './AdminInput.module.css';

/** Labeled input or textarea with hint and error states. */
export default function AdminInput({
  label,
  hint,
  error,
  required = false,
  multiline = false,
  rows = 4,
  suffix = null,
  trailing = null,
  ltr = false,
  id,
  className = '',
  fieldClassName = '',
  ...rest
}) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const describedBy = error
    ? `${inputId}-error`
    : hint
      ? `${inputId}-hint`
      : undefined;

  const sharedProps = {
    id: inputId,
    className: styles.input,
    'aria-invalid': error ? 'true' : undefined,
    'aria-describedby': describedBy,
    'aria-required': required || undefined,
    dir: ltr ? 'ltr' : undefined,
    ...rest,
  };

  return (
    <div className={`${styles.field} ${fieldClassName}`}>
      {label ? (
        <label htmlFor={inputId} className={styles.label}>
          <span>{label}</span>
          {required ? (
            <span className={styles.required} aria-hidden="true">
              *
            </span>
          ) : null}
        </label>
      ) : null}

      <div
        className={`${styles.control} ${multiline ? styles.controlMultiline : ''} ${
          error ? styles.controlError : ''
        } ${suffix ? styles.controlWithSuffix : ''} ${className}`}
      >
        {multiline ? (
          <textarea rows={rows} {...sharedProps} />
        ) : (
          <input {...sharedProps} />
        )}
        {suffix ? <span className={styles.suffix}>{suffix}</span> : null}
        {trailing}
      </div>

      {error ? (
        <p id={`${inputId}-error`} className={styles.error} role="alert">
          {error}
        </p>
      ) : hint ? (
        <p id={`${inputId}-hint`} className={styles.hint}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}
