'use client';

import { Plus, Trash2 } from 'lucide-react';
import AdminButton from '@/components/admin/ui/AdminButton/AdminButton';
import { PRODUCT_LIMITS } from '@/utils/admin/productHelpers';
import { toPersianDigits } from '@/utils/format';
import styles from './SpecEditor.module.css';

/** Dynamic key/value specification editor. Keeps the existing specs structure. */
export default function SpecEditor({ specs = [], onChange, error = null }) {
  const updateRow = (index, field, value) => {
    onChange(specs.map((spec, itemIndex) => (itemIndex === index ? { ...spec, [field]: value } : spec)));
  };

  const addRow = () => {
    if (specs.length >= PRODUCT_LIMITS.MAX_SPECS) return;
    onChange([...specs, { label: '', value: '' }]);
  };

  const removeRow = (index) => {
    if (specs.length <= 1) return;
    onChange(specs.filter((_, itemIndex) => itemIndex !== index));
  };

  return (
    <div className={styles.editor}>
      <div className={styles.header}>
        <div className={styles.headerText}>
          <span className={styles.title}>مشخصات فنی</span>
          <span className={styles.subtitle}>
            هر ردیف یک ویژگی مثل «حافظه داخلی» و مقدار آن را نشان می‌دهد.
          </span>
        </div>
        <span className={styles.count}>
          {toPersianDigits(specs.length)} از {toPersianDigits(PRODUCT_LIMITS.MAX_SPECS)}
        </span>
      </div>

      <div className={styles.tableHead} aria-hidden="true">
        <span>عنوان مشخصه</span>
        <span>مقدار</span>
        <span />
      </div>

      <div className={styles.rows}>
        {specs.map((spec, index) => (
          <div key={index} className={styles.row}>
            <input
              type="text"
              className={styles.input}
              value={spec.label}
              onChange={(event) => updateRow(index, 'label', event.target.value)}
              placeholder="مثلاً حافظه داخلی"
              aria-label={`عنوان مشخصه ${toPersianDigits(index + 1)}`}
              maxLength={80}
            />
            <input
              type="text"
              className={`${styles.input} ${styles.valueInput}`}
              value={spec.value}
              onChange={(event) => updateRow(index, 'value', event.target.value)}
              placeholder="مثلاً ۲۵۶ گیگابایت"
              aria-label={`مقدار مشخصه ${toPersianDigits(index + 1)}`}
              maxLength={160}
            />
            <button
              type="button"
              className={styles.removeButton}
              onClick={() => removeRow(index)}
              disabled={specs.length <= 1}
              title={specs.length <= 1 ? 'حداقل یک مشخصه لازم است' : 'حذف مشخصه'}
              aria-label={`حذف مشخصه ${toPersianDigits(index + 1)}`}
            >
              <Trash2 size={16} strokeWidth={1.9} aria-hidden="true" />
            </button>
          </div>
        ))}
      </div>

      {error ? (
        <p className={styles.error} role="alert">
          {error}
        </p>
      ) : null}

      <div>
        <AdminButton
          variant="secondary"
          size="sm"
          onClick={addRow}
          disabled={specs.length >= PRODUCT_LIMITS.MAX_SPECS}
          icon={<Plus size={15} strokeWidth={2} aria-hidden="true" />}
        >
          افزودن مشخصه
        </AdminButton>
      </div>
    </div>
  );
}
