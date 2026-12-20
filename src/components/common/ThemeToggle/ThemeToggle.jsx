'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/components/common/ThemeProvider/ThemeProvider';
import styles from './ThemeToggle.module.css';

/** Light / Dark switcher shown in the public header. */
export default function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';
  const label = isDark ? 'تغییر به حالت روشن' : 'تغییر به حالت تاریک';

  return (
    <button
      type="button"
      className={`${styles.toggle} ${className}`}
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      aria-pressed={isDark}
    >
      <span className={styles.icons} aria-hidden="true">
        <span className={styles.iconSlot} data-active={!isDark}>
          <Sun size={15} strokeWidth={1.9} />
        </span>
        <span className={styles.iconSlot} data-active={isDark}>
          <Moon size={15} strokeWidth={1.9} />
        </span>
      </span>
    </button>
  );
}
