import styles from './SectionHeading.module.css';

/** Shared editorial section header: latin eyebrow, Persian title, description. */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'start',
  action = null,
  tone = 'dark',
  id,
}) {
  return (
    <div className={`${styles.wrapper} ${styles[align]} ${styles[tone]}`}>
      <div className={styles.text}>
        {eyebrow ? <span className={styles.eyebrow}>{eyebrow}</span> : null}
        <h2 className={styles.title} id={id}>
          {title}
        </h2>
        {description ? <p className={styles.description}>{description}</p> : null}
      </div>
      {action ? <div className={styles.action}>{action}</div> : null}
    </div>
  );
}
