'use client';

import { useState } from 'react';
import { Palette, Plus, X } from 'lucide-react';
import { toPersianDigits } from '@/utils/format';
import { PRODUCT_LIMITS } from '@/utils/admin/productHelpers';
import styles from './ColorEditor.module.css';

/** Add/remove product color names. Keeps the existing colors string-array shape. */
export default function ColorEditor({ colors = [], onChange, error = null }) {
  const [value, setValue] = useState('');
  const [hint, setHint] = useState('');

  const addColor = () => {
    const nextColor = value.trim();
    if (!nextColor) {
      setHint('نام رنگ را وارد کنید.');
      return;
    }
    if (colors.length >= PRODUCT_LIMITS.MAX_COLORS) {
      setHint(`حداکثر ${toPersianDigits(PRODUCT_LIMITS.MAX_COLORS)} رنگ مجاز است.`);
      return;
    }
    if (colors.some((color) => color.trim().toLowerCase() === nextColor.toLowerCase())) {
      setHint('این رنگ قبلاً اضافه شده است.');
      return;
    }
    onChange([...colors, nextColor]);
    setValue('');
    setHint('');
  };

  const removeColor = (index) => {
    onChange(colors.filter((_, itemIndex) => itemIndex !== index));
    setHint('');
  };

  return (
    <div className={styles.editor}>
      <div className={styles.header}>
        <div className={styles.headerText}>
          <span className={styles.title}>رنگ‌های محصول</span>
          <span className={styles.subtitle}>
            نام رنگ‌هایی که مشتری می‌تواند برای این محصول بررسی کند.
          </span>
        </div>
        <span className={styles.count}>
          {toPersianDigits(colors.length)} رنگ
        </span>
      </div>

      {colors.length > 0 ? (
        <ul className={styles.chips}>
          {colors.map((color, index) => (
            <li key={`${color}-${index}`} className={styles.chip}>
              <span className={styles.chipDot} aria-hidden="true" />
              <span>{color}</span>
              <button
                type="button"
                className={styles.chipRemove}
                onClick={() => removeColor(index)}
                aria-label={`حذف رنگ ${color}`}
                title="حذف رنگ"
              >
                <X size={13} strokeWidth={2.2} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className={styles.empty}>
          <Palette size={15} strokeWidth={1.8} aria-hidden="true" />
          هنوز رنگی اضافه نشده است؛ حداقل یک رنگ وارد کنید.
        </p>
      )}

      <div className={styles.addRow}>
        <div className={styles.inputWrap}>
          <input
            type="text"
            className={styles.input}
            value={value}
            onChange={(event) => {
              setValue(event.target.value);
              if (hint) setHint('');
            }}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                event.preventDefault();
                addColor();
              }
            }}
            placeholder="مثلاً تیتانیوم آبی"
            aria-label="نام رنگ جدید"
            maxLength={40}
          />
        </div>
        <button
          type="button"
          className={styles.addButton}
          onClick={addColor}
          disabled={colors.length >= PRODUCT_LIMITS.MAX_COLORS}
        >
          <Plus size={15} strokeWidth={2} aria-hidden="true" />
          <span>افزودن رنگ</span>
        </button>
      </div>

      {hint ? (
        <p className={styles.hint} role="status">
          {hint}
        </p>
      ) : null}

      {error ? (
        <p className={styles.error} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
