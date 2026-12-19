'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  CornerDownLeft,
  Package,
  Search,
  Sparkles,
  Wrench,
  LayoutGrid,
  FileText,
  X,
} from 'lucide-react';
import { buildSearchIndex, searchLocal, searchSuggestions } from '@/utils/search';
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll';
import styles from './SearchOverlay.module.css';

const typeIcon = {
  product: Package,
  category: LayoutGrid,
  service: Wrench,
  page: FileText,
};

export default function SearchOverlay({ onClose, products = [] }) {
  const router = useRouter();
  const inputRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  useLockBodyScroll(true);

  const searchIndex = useMemo(
    () => buildSearchIndex(products.length > 0 ? products : undefined),
    [products],
  );
  const results = useMemo(() => searchLocal(query, 9, searchIndex), [query, searchIndex]);
  const popular = useMemo(
    () => searchIndex.filter((item) => item.type === 'product').slice(0, 3),
    [searchIndex]
  );

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const go = (href) => {
    onClose();
    router.push(href);
  };

  const onKeyDown = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((index) => (results.length ? (index + 1) % results.length : 0));
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((index) =>
        results.length ? (index - 1 + results.length) % results.length : 0
      );
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      const item = results[activeIndex];
      if (item) go(item.href);
    }
  };

  const listToRender = query.trim() ? results : popular;

  return (
    <motion.div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-label="جستجوی سراسری"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <button type="button" className={styles.backdrop} onClick={onClose} aria-label="بستن جستجو" />

      <motion.div
        className={styles.panel}
        initial={{ opacity: 0, y: prefersReduced ? 0 : -18, scale: prefersReduced ? 1 : 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: prefersReduced ? 0 : -12 }}
        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className={styles.inputRow}>
          <Search size={18} strokeWidth={1.7} className={styles.inputIcon} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={onKeyDown}
            placeholder="جستجوی محصول، دسته‌بندی یا خدمات…"
            className={styles.input}
            aria-label="متن جستجو"
            autoComplete="off"
          />
          <button type="button" className={styles.esc} onClick={onClose} aria-label="بستن">
            <X size={17} strokeWidth={2} className={styles.closeIcon} aria-hidden="true" />
            <span className={styles.escText}>Esc</span>
          </button>
        </div>

        <div className={styles.body}>
          {!query.trim() ? (
            <div className={styles.suggestions}>
              <span className={styles.groupTitle}>
                <Sparkles size={13} strokeWidth={1.8} /> پیشنهادهای پرتکرار
              </span>
              <div className={styles.chips}>
                {searchSuggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    className={styles.chip}
                    onClick={() => setQuery(suggestion)}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
              <span className={styles.hint}>با کلیدهای بالا و پایین حرکت کنید و Enter را بزنید.</span>
            </div>
          ) : null}

          <div className={styles.results} role="listbox" aria-label="نتایج جستجو">
            {query.trim() && results.length === 0 ? (
              <div className={styles.empty}>
                <Search size={26} strokeWidth={1.4} />
                <p className={styles.emptyTitle}>نتیجه‌ای پیدا نشد</p>
                <p className={styles.emptyText}>
                  عبارت دیگری را امتحان کنید یا برای راهنمایی با ما در واتس‌اپ در تماس باشید.
                </p>
              </div>
            ) : null}

            {listToRender.map((item, index) => {
              const Icon = typeIcon[item.type] || Package;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={index === activeIndex}
                  className={styles.result}
                  data-active={index === activeIndex}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => go(item.href)}
                >
                  <span className={styles.resultIcon}>
                    <Icon size={16} strokeWidth={1.7} />
                  </span>
                  <span className={styles.resultText}>
                    <span className={styles.resultTitle}>{item.title}</span>
                    <span className={styles.resultSub}>{item.subtitle}</span>
                  </span>
                  <span className={styles.resultType}>{item.group}</span>
                  <CornerDownLeft size={14} strokeWidth={1.6} className={styles.enter} />
                </button>
              );
            })}
          </div>
        </div>

        <div className={styles.footer}>
          <span className={styles.footerNote}>جستجو روی محصولات، دسته‌ها و خدمات سایت</span>
          <button type="button" className={styles.allLink} onClick={() => go('/products')}>
            همه محصولات
            <ArrowLeft size={14} strokeWidth={1.8} />
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
