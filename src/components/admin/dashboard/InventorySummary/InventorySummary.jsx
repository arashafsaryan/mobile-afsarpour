import { ImageIcon, PackageCheck, Archive, PackageX } from 'lucide-react';
import AdminCard from '@/components/admin/ui/AdminCard/AdminCard';
import { formatPercent } from '@/utils/admin/formatPrice';
import { formatCount } from '@/utils/admin/productHelpers';
import styles from './InventorySummary.module.css';

/** Catalog health: stock share, image coverage, archived count and unavailable items. */
export default function InventorySummary({ products = [] }) {
  const active = products.filter((product) => !product.archived);
  const archived = products.filter((product) => product.archived);
  const total = active.length;
  const inStock = active.filter((product) => product.inStock).length;
  const withImages = active.filter((product) => (product.images?.length || 0) > 0).length;
  const withoutImages = total - withImages;
  const outOfStock = active.filter((product) => !product.inStock);

  const stockRate = total > 0 ? Math.round((inStock / total) * 100) : 0;
  const imageRate = total > 0 ? Math.round((withImages / total) * 100) : 0;

  return (
    <AdminCard padding="none" className={styles.card}>
      <div className={styles.header}>
        <h2 className={styles.title}>وضعیت کاتالوگ</h2>
        <p className={styles.subtitle}>نگاهی سریع به موجودی و تصاویر محصولات فعال</p>
      </div>

      <div className={styles.body}>
        <div className={styles.ringRow}>
          <div
            className={styles.ring}
            style={{
              background: `conic-gradient(#12b76a ${stockRate * 3.6}deg, #eef0f3 0deg)`,
            }}
            role="img"
            aria-label={`${formatPercent(stockRate)} از محصولات فعال موجود هستند`}
          >
            <span className={styles.ringInner}>
              <strong>{formatPercent(stockRate)}</strong>
              <small>موجود</small>
            </span>
          </div>

          <dl className={styles.facts}>
            <div className={styles.fact}>
              <dt>
                <PackageCheck size={15} strokeWidth={1.9} aria-hidden="true" />
                موجود
              </dt>
              <dd>{formatCount(inStock)} محصول</dd>
            </div>
            <div className={styles.fact}>
              <dt>
                <PackageX size={15} strokeWidth={1.9} aria-hidden="true" />
                ناموجود
              </dt>
              <dd>{formatCount(outOfStock.length)} محصول</dd>
            </div>
            <div className={styles.fact}>
              <dt>
                <Archive size={15} strokeWidth={1.9} aria-hidden="true" />
                بایگانی‌شده
              </dt>
              <dd>{formatCount(archived.length)} محصول</dd>
            </div>
          </dl>
        </div>

        <div className={styles.imageBox}>
          <div className={styles.imageTop}>
            <span className={styles.imageLabel}>
              <ImageIcon size={15} strokeWidth={1.9} aria-hidden="true" />
              محصولات دارای تصویر واقعی
            </span>
            <strong className={styles.imageValue}>
              {formatCount(withImages)} از {formatCount(total)}
            </strong>
          </div>
          <div className={styles.imageTrack} aria-hidden="true">
            <span className={styles.imageBar} style={{ width: `${imageRate}%` }} />
          </div>
          <p className={styles.imageHint}>
            {withoutImages > 0
              ? `${formatCount(withoutImages)} محصول هنوز تصویر واقعی ندارد؛ در ویرایش محصول می‌توانید عکس اضافه کنید.`
              : 'همه محصولات فعال تصویر واقعی دارند.'}
          </p>
        </div>

        {outOfStock.length > 0 ? (
          <div className={styles.unavailable}>
            <span className={styles.unavailableTitle}>محصولات ناموجود</span>
            <ul className={styles.unavailableList}>
              {outOfStock.slice(0, 4).map((product) => (
                <li key={product.id}>
                  <span className={styles.unavailableDot} aria-hidden="true" />
                  <span>{product.name}</span>
                </li>
              ))}
              {outOfStock.length > 4 ? (
                <li className={styles.more}>
                  و {formatCount(outOfStock.length - 4)} محصول دیگر
                </li>
              ) : null}
            </ul>
          </div>
        ) : null}
      </div>
    </AdminCard>
  );
}
