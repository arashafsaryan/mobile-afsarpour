'use client';

import { useId } from 'react';
import { ChevronDown } from 'lucide-react';
import styles from './AdminSelect.module.css';

/** Accessible native select with consistent admin styling. */
export default function AdminSelect({
  label,
  hint,
  error,
  required = false,
  options = [],
  placeholder = null,
  id,
  className = '',
  fieldClassName = '',
  ...rest
}) {
  const generatedId = useId();
  const selectId = id || generatedId;
  const describedBy = error
    ? `${selectId}-error`
    : hint
      ? `${selectId}-hint`
      : undefined;

  return (
    <div className={`${styles.field} ${fieldClassName}`}>
      {label ? (
        <label htmlFor={selectId} className={styles.label}>
          <span>{label}</span>
          {required ? (
            <span className={styles.required} aria-hidden="true">
              *
            </span>
          ) : null}
        </label>
      ) : null}

      <div
        className={`${styles.control} ${error ? styles.controlError : ''} ${className}`}
      >
        <select
          id={selectId}
          className={styles.select}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={describedBy}
          aria-required={required || undefined}
          {...rest}
        >
          {placeholder ? <option value="">{placeholder}</option> : null}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown size={15} className={styles.chevron} aria-hidden="true" />
      </div>

      {error ? (
        <p id={`${selectId}-error`} className={styles.error} role="alert">
          {error}
        </p>
      ) : hint ? (
        <p id={`${selectId}-hint`} className={styles.hint}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}
