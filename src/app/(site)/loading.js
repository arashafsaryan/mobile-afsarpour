import styles from './loading.module.css';

export default function Loading() {
  return (
    <div className={styles.wrapper} role="status" aria-live="polite" data-page-loading="true">
      <div className={styles.stack} aria-hidden="true">
        <span className={styles.halo} />
        <span className={styles.orbit}>
          <span className={styles.orbitDot} />
        </span>
        <span className={styles.orbitInner} />
        <span className={styles.mark}>MA</span>
      </div>

      <div className={styles.copy}>
        <span className={styles.brand}>موبایل افسرپور</span>
        <p className={styles.text}>در حال بارگذاری…</p>
      </div>

      <span className={styles.track} aria-hidden="true">
        <span className={styles.bar} />
      </span>
    </div>
  );
}
