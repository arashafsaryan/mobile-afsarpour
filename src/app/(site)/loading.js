import styles from './loading.module.css';

export default function Loading() {
  return (
    <div className={styles.wrapper} role="status" aria-live="polite" data-page-loading="true">
      <div className={styles.ring} aria-hidden="true" />
      <p className={styles.text}>در حال بارگذاری…</p>
    </div>
  );
}
