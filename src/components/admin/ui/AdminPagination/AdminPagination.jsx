'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { toPersianDigits } from '@/utils/format';
import styles from './AdminPagination.module.css';

const buildPages = (page, totalPages) => {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const pages = new Set([1, totalPages, page - 1, page, page + 1]);
  const sorted = [...pages].filter((item) => item >= 1 && item <= totalPages).sort((a, b) => a - b);
  const result = [];

  sorted.forEach((item, index) => {
    if (index > 0 && item - sorted[index - 1] > 1) {
      result.push(`gap-${item}`);
    }
    result.push(item);
  });

  return result;
};

/** RTL pagination with numbered pages and previous/next controls. */
export default function AdminPagination({ page, totalPages, onPageChange, total = null }) {
  if (totalPages <= 1) return null;

  const pages = buildPages(page, totalPages);

  return (
    <nav className={styles.pagination} aria-label="صفحه‌بندی محصولات">
      {total !== null ? (
        <span className={styles.summary}>
          صفحه {toPersianDigits(page)} از {toPersianDigits(totalPages)} ·{' '}
          {toPersianDigits(total)} محصول
        </span>
      ) : (
        <span className={styles.summary}>
          صفحه {toPersianDigits(page)} از {toPersianDigits(totalPages)}
        </span>
      )}

      <div className={styles.controls}>
        <button
          type="button"
          className={styles.navButton}
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          aria-label="صفحه قبل"
        >
          <ChevronRight size={16} strokeWidth={2} aria-hidden="true" />
          <span>قبلی</span>
        </button>

        <div className={styles.pages}>
          {pages.map((item) =>
            typeof item === 'string' ? (
              <span key={item} className={styles.gap} aria-hidden="true">
                …
              </span>
            ) : (
              <button
                key={item}
                type="button"
                className={styles.pageButton}
                data-active={item === page}
                aria-current={item === page ? 'page' : undefined}
                aria-label={`صفحه ${toPersianDigits(item)}`}
                onClick={() => onPageChange(item)}
              >
                {toPersianDigits(item)}
              </button>
            ),
          )}
        </div>

        <button
          type="button"
          className={styles.navButton}
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
          aria-label="صفحه بعد"
        >
          <span>بعدی</span>
          <ChevronLeft size={16} strokeWidth={2} aria-hidden="true" />
        </button>
      </div>
    </nav>
  );
}
