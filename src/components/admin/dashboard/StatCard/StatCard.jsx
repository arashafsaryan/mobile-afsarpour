import { toPersianDigits } from '@/utils/format';
import styles from './StatCard.module.css';

/** One KPI card on the overview page. */
export default function StatCard({
  icon,
  label,
  value,
  hint,
  tone = 'neutral',
}) {
  return (
    <article className={styles.card} data-tone={tone}>
      <div className={styles.top}>
        <span className={styles.iconWrap} aria-hidden="true">
          {icon}
        </span>
        <span className={styles.label}>{label}</span>
      </div>
      <p className={styles.value}>{toPersianDigits(value)}</p>
      {hint ? <p className={styles.hint}>{hint}</p> : null}
    </article>
  );
}
