import { Package, PackageCheck, PackageX, Sparkles, Star } from 'lucide-react';
import StatCard from '@/components/admin/dashboard/StatCard/StatCard';
import { formatPercent } from '@/utils/admin/formatPrice';
import { formatCount } from '@/utils/admin/productHelpers';
import styles from './StatsOverview.module.css';

/** KPI row derived only from real catalog fields. No invented sales metrics. */
export default function StatsOverview({ products = [] }) {
  const active = products.filter((product) => !product.archived);
  const total = active.length;
  const inStock = active.filter((product) => product.inStock).length;
  const outOfStock = total - inStock;
  const featured = active.filter((product) => product.featured).length;
  const newProducts = active.filter((product) => product.isNew).length;
  const stockRate = total > 0 ? Math.round((inStock / total) * 100) : 0;

  return (
    <section className={styles.section} aria-labelledby="stats-heading">
      <div className={styles.heading}>
        <div>
          <h2 id="stats-heading" className={styles.title}>
            شاخص‌های محصولات
          </h2>
          <p className={styles.subtitle}>
            اعداد از کاتالوگ فعلی فروشگاه محاسبه شده‌اند؛ محصولات بایگانی‌شده در این بخش
            شمرده نمی‌شوند.
          </p>
        </div>
        <span className={styles.chip}>
          {formatCount(total)} محصول فعال · {formatPercent(stockRate)} موجود
        </span>
      </div>

      <div className={styles.grid}>
        <StatCard
          icon={<Package size={18} strokeWidth={1.9} />}
          label="کل محصولات فعال"
          value={total}
          hint="همه محصولات غیربایگانی‌شده"
          tone="neutral"
        />
        <StatCard
          icon={<PackageCheck size={18} strokeWidth={1.9} />}
          label="محصولات موجود"
          value={inStock}
          hint={`${formatPercent(stockRate)} از کاتالوگ فعال`}
          tone="success"
        />
        <StatCard
          icon={<PackageX size={18} strokeWidth={1.9} />}
          label="محصولات ناموجود"
          value={outOfStock}
          hint={outOfStock > 0 ? 'برای پیگیری موجودی بررسی کنید' : 'همه محصولات موجود هستند'}
          tone="danger"
        />
        <StatCard
          icon={<Star size={18} strokeWidth={1.9} />}
          label="محصولات ویژه"
          value={featured}
          hint="نمایش در بخش انتخاب‌های ویژه صفحه اصلی"
          tone="accent"
        />
        <StatCard
          icon={<Sparkles size={18} strokeWidth={1.9} />}
          label="محصولات جدید"
          value={newProducts}
          hint="دارای برچسب «جدید» در فروشگاه"
          tone="info"
        />
      </div>
    </section>
  );
}
