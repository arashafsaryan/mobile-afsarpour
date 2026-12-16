import {
  Cable,
  Headphones,
  ImageOff,
  Layers,
  PlugZap,
  ShieldCheck,
  Smartphone,
  Watch,
} from 'lucide-react';
import { getPrimaryImage } from '@/utils/admin/productHelpers';
import styles from './ProductThumb.module.css';

const CATEGORY_ICONS = {
  'mobile-phones': Smartphone,
  chargers: PlugZap,
  headphones: Headphones,
  glass: ShieldCheck,
  cases: Layers,
  cables: Cable,
  accessories: Watch,
};

/**
 * Product thumbnail: the primary selected image, or a neutral placeholder when
 * a product has no real photo yet.
 */
export default function ProductThumb({ product, size = 'sm', className = '' }) {
  const image = getPrimaryImage(product);
  const FallbackIcon = CATEGORY_ICONS[product?.category] || ImageOff;

  return (
    <span className={`${styles.thumb} ${styles[size] || styles.sm} ${className}`}>
      {image ? (
        // Blob/data preview URLs from local selection. Not a Next.js remote asset yet.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={image.url} alt={`تصویر ${product.name}`} className={styles.image} />
      ) : (
        <span
          className={styles.fallback}
          role="img"
          aria-label="این محصول هنوز تصویر واقعی ندارد"
        >
          <FallbackIcon strokeWidth={1.6} aria-hidden="true" />
        </span>
      )}
    </span>
  );
}
