import { Archive, Sparkles, Star } from 'lucide-react';
import AdminBadge from '@/components/admin/ui/AdminBadge/AdminBadge';
import styles from './ProductStatus.module.css';

/** Stock, featured, new and archive badges for a product. */
export default function ProductStatus({
  product,
  size = 'sm',
  showArchive = true,
  showImageWarning = false,
}) {
  const hasImages = (product?.images?.length || 0) > 0;

  return (
    <div className={styles.badges}>
      {product.inStock ? (
        <AdminBadge tone="success" size={size} dot>
          موجود
        </AdminBadge>
      ) : (
        <AdminBadge tone="danger" size={size} dot>
          ناموجود
        </AdminBadge>
      )}

      {product.featured ? (
        <AdminBadge
          tone="accent"
          size={size}
          icon={<Star size={11} strokeWidth={2} aria-hidden="true" />}
        >
          ویژه
        </AdminBadge>
      ) : null}

      {product.isNew ? (
        <AdminBadge
          tone="info"
          size={size}
          icon={<Sparkles size={11} strokeWidth={2} aria-hidden="true" />}
        >
          جدید
        </AdminBadge>
      ) : null}

      {showArchive && product.archived ? (
        <AdminBadge
          tone="neutral"
          size={size}
          icon={<Archive size={11} strokeWidth={2} aria-hidden="true" />}
        >
          بایگانی
        </AdminBadge>
      ) : null}

      {showImageWarning && !hasImages ? (
        <AdminBadge tone="warning" size={size}>
          بدون تصویر
        </AdminBadge>
      ) : null}
    </div>
  );
}
