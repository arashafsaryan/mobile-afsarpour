import styles from './template.module.css';

/** Subtle fade between routes. Re-mounts on navigation because it is a template. */
export default function Template({ children }) {
  return <div className={styles.template}>{children}</div>;
}
