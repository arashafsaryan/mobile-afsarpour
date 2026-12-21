'use client';

import Link from 'next/link';
import {
  Archive,
  Eye,
  Pencil,
  RotateCcw,
  SearchX,
  Trash2,
} from 'lucide-react';
import AdminEmptyState from '@/components/admin/ui/AdminEmptyState/AdminEmptyState';
import ProductStatus from '@/components/admin/products/ProductStatus/ProductStatus';
import ProductThumb from '@/components/admin/products/ProductThumb/ProductThumb';
import { brands } from '@/data/brands';
import { categories as defaultCategories } from '@/data/categories';
import { formatToman } from '@/utils/admin/formatPrice';
import { isHomepagePinned } from '@/utils/admin/productHelpers';
import styles from './ProductTable.module.css';

function TableSkeleton() {
  return (
    <div className={styles.skeleton} role="status" aria-label="در حال بارگذاری محصولات">
      {Array.from({ length: 5 }, (_, index) => (
        <div key={index} className={styles.skeletonRow}>
          <span className={styles.skeletonThumb} />
          <span className={styles.skeletonLines}>
            <span />
            <span />
          </span>
          <span className={styles.skeletonCell} />
          <span className={styles.skeletonCell} />
          <span className={styles.skeletonCell} />
        </div>
      ))}
    </div>
  );
}

/**
 * Responsive product table. Below 900px each row becomes a compact card.
 */
export default function ProductTable({
  products = [],
  categories = defaultCategories,
  loading = false,
  archiveStatus = 'active',
  busyId = null,
  onView,
  onArchive,
  onRestore,
  onDelete,
  emptyAction = null,
}) {
  if (loading) {
    return <TableSkeleton />;
  }

  if (products.length === 0) {
    return (
      <div className={styles.emptyCard}>
        <AdminEmptyState
          icon={<SearchX size={24} strokeWidth={1.6} />}
          title={
            archiveStatus === 'archived'
              ? 'محصول بایگانی‌شده‌ای پیدا نشد'
              : 'محصولی با این مشخصات پیدا نشد'
          }
          description={
            archiveStatus === 'archived'
              ? 'محصولاتی که بایگانی می‌کنید در این بخش نگه داشته می‌شوند و می‌توانید آن‌ها را بازگردانید.'
              : 'عبارت جستجو یا فیلترها را تغییر دهید. اگر محصول جدیدی دارید، آن را اضافه کنید.'
          }
          action={emptyAction}
        />
      </div>
    );
  }

  return (
    <div className={styles.card}>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <caption className="srOnly">فهرست محصولات فروشگاه</caption>
          <thead>
            <tr>
              <th scope="col">محصول</th>
              <th scope="col">برند</th>
              <th scope="col">دسته‌بندی</th>
              <th scope="col">قیمت</th>
              <th scope="col">وضعیت</th>
              <th scope="col" className={styles.actionsHead}>
                عملیات
              </th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => {
              const brand = brands.find((item) => item.slug === product.brand);
              const category = categories.find((item) => item.slug === product.category);
              const pinned = isHomepagePinned(product.slug);
              const busy = busyId === product.id;

              return (
                <tr key={product.id} data-archived={product.archived}>
                  <td data-label="محصول" className={styles.productCell}>
                    <div className={styles.productInfo}>
                      <ProductThumb product={product} size="sm" />
                      <div className={styles.nameBlock}>
                        <Link href={`/admin/products/${product.id}`} className={styles.name}>
                          {product.name}
                        </Link>
                        <span className={styles.latin} dir="ltr">
                          {product.nameLatin || '—'}
                        </span>
                        <span className={styles.slug} dir="ltr">
                          /{product.slug}
                        </span>
                      </div>
                    </div>
                  </td>

                  <td data-label="برند">
                    <span className={styles.brandChip}>{brand?.titleFa || product.brand || '—'}</span>
                  </td>

                  <td data-label="دسته‌بندی">
                    <span className={styles.category}>{category?.title || product.category || '—'}</span>
                  </td>

                  <td data-label="قیمت">
                    <div className={styles.priceBlock}>
                      <span className={styles.price}>{formatToman(product.price)}</span>
                      {product.oldPrice ? (
                        <span className={styles.oldPrice}>{formatToman(product.oldPrice)}</span>
                      ) : null}
                    </div>
                  </td>

                  <td data-label="وضعیت">
                    <ProductStatus product={product} showImageWarning />
                  </td>

                  <td data-label="عملیات" className={styles.actionsCell}>
                    <div className={styles.actions}>
                      <button
                        type="button"
                        className={styles.iconButton}
                        onClick={() => onView(product)}
                        title="مشاهده جزئیات"
                        aria-label={`مشاهده جزئیات ${product.name}`}
                      >
                        <Eye size={16} strokeWidth={1.9} aria-hidden="true" />
                      </button>

                      <Link
                        href={`/admin/products/${product.id}`}
                        className={styles.iconButton}
                        title="ویرایش محصول"
                        aria-label={`ویرایش ${product.name}`}
                      >
                        <Pencil size={16} strokeWidth={1.9} aria-hidden="true" />
                      </Link>

                      {product.archived ? (
                        <button
                          type="button"
                          className={`${styles.iconButton} ${styles.restoreButton}`}
                          onClick={() => onRestore(product)}
                          disabled={busy}
                          title="بازگرداندن به محصولات فعال"
                          aria-label={`بازگرداندن ${product.name} به محصولات فعال`}
                        >
                          <RotateCcw size={16} strokeWidth={1.9} aria-hidden="true" />
                        </button>
                      ) : (
                        <button
                          type="button"
                          className={styles.iconButton}
                          onClick={() => onArchive(product)}
                          disabled={busy}
                          title="بایگانی محصول"
                          aria-label={`بایگانی ${product.name}`}
                        >
                          <Archive size={16} strokeWidth={1.9} aria-hidden="true" />
                        </button>
                      )}

                      <button
                        type="button"
                        className={`${styles.iconButton} ${styles.deleteButton}`}
                        onClick={() => onDelete(product)}
                        disabled={pinned || busy}
                        title={
                          pinned
                            ? 'این محصول در بخش ثابت صفحه اصلی استفاده می‌شود؛ به جای حذف، آن را بایگانی کنید.'
                            : 'حذف محصول'
                        }
                        aria-label={
                          pinned
                            ? `حذف ${product.name} ممکن نیست؛ محصول در صفحه اصلی استفاده می‌شود`
                            : `حذف ${product.name}`
                        }
                      >
                        <Trash2 size={16} strokeWidth={1.9} aria-hidden="true" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

