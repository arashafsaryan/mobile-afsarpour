'use client';

import { useEffect, useRef } from 'react';
import styles from './Reveal.module.css';

/* One shared observer for every section on the page: much lighter than one
   motion component per element, especially on low-end phones. */
let sharedObserver = null;

const getObserver = () => {
  if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
    return null;
  }
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.dataset.visible = 'true';
          sharedObserver.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
  }
  return sharedObserver;
};

/**
 * Scroll-triggered reveal wrapper used across all sections.
 * Pure CSS transition + IntersectionObserver; honors prefers-reduced-motion.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 24,
  className = '',
  as: Tag = 'div',
  once = true,
  amount = 0.2,
}) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      node.dataset.visible = 'true';
      return undefined;
    }

    const observer = getObserver();
    if (!observer) {
      node.dataset.visible = 'true';
      return undefined;
    }

    observer.observe(node);
    return () => observer.unobserve(node);
  }, []);

  return (
    <Tag
      ref={ref}
      className={`${styles.reveal} ${className}`.trim()}
      style={{
        '--reveal-delay': `${Math.max(0, delay) * 1000}ms`,
        '--reveal-y': `${y}px`,
      }}
    >
      {children}
    </Tag>
  );
}
