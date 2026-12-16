import { Layers } from 'lucide-react';
import AdminCard from '@/components/admin/ui/AdminCard/AdminCard';
import AdminEmptyState from '@/components/admin/ui/AdminEmptyState/AdminEmptyState';
import { formatCount } from '@/utils/admin/productHelpers';
import styles from './CategoryOverview.module.css';

/** Category distribution for active products. */
export default function CategoryOverview({ products = [], categories = [] }) {
  const active = products.filter((product) => !product.archived);
  const total = active.length;
  const rows = categories
    .map((category) => ({
      ...category,
      count: active.filter((product) => product.category === category.slug).length,
    }))
    .sort((a, b) => b.count - a.count);

  const maxCount = Math.max(1, ...rows.map((row) => row.count));

  return (
    <AdminCard padding="none" className={styles.card}>
      <div className={styles.header}>
        <div className={styles.headerText}>
          <span className={styles.iconWrap} aria-hidden="true">
            <Layers size={18} strokeWidth={1.9} />
          </span>
          <div>
            <h2 className={styles.title}>توزیع محصولات در دسته‌بندی‌ها</h2>
            <p className={styles.subtitle}>
              {total > 0
                ? `${formatCount(total)} محصول فعال در ${formatCount(
                    rows.filter((row) => row.count > 0).length,
                  )} دسته‌بندی`
                : 'هنوز محصول فعالی در کاتالوگ نیست.'}
            </p>
          </div>
        </div>
      </div>

      {total === 0 ? (
        <AdminEmptyState
          compact
          icon={<Layers size={24} strokeWidth={1.6} />}
          title="داده‌ای برای نمایش نیست"
          description="با افزودن محصول، توزیع دسته‌بندی‌ها اینجا نمایش داده می‌شود."
        />
      ) : (
        <ul className={styles.list}>
          {rows.map((row) => {
            const share = total > 0 ? Math.round((row.count / total) * 100) : 0;
            const barWidth = row.count > 0 ? Math.max(6, Math.round((row.count / maxCount) * 100)) : 0;
            return (
              <li key={row.slug} className={styles.row}>
                <div className={styles.rowTop}>
                  <span className={styles.rowLabel}>{row.title}</span>
                  <span className={styles.rowMeta}>
                    <strong>{formatCount(row.count)}</strong>
                    <span>محصول · {formatCount(share)}٪</span>
                  </span>
                </div>
                <div className={styles.track} aria-hidden="true">
                  <span
                    className={styles.bar}
                    style={{ width: `${barWidth}%` }}
                    data-empty={row.count === 0}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </AdminCard>
  );
}
