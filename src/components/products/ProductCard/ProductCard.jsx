import Link from 'next/link';
import { ArrowUpLeft } from 'lucide-react';
import ProductArt from '@/components/common/ProductArt/ProductArt';
import { getBrand } from '@/data/brands';
import { formatPrice } from '@/utils/format';
import styles from './ProductCard.module.css';

export default function ProductCard({ product, priority = false }) {
  const brand = getBrand(product.brand);

  return (
    <article className={styles.card} data-featured={product.featured}>
      <Link href={`/products/${product.slug}`} className={styles.link}>
        <div className={styles.media}>
          <span className={styles.mediaGlow} aria-hidden="true" />
          <span className={styles.badges}>
            {product.isNew ? <span className={styles.badgeNew}>جدید</span> : null}
            {product.featured ? <span className={styles.badgeFeatured}>ویژه</span> : null}
          </span>
          <div className={styles.artWrap}>
            <ProductArt type={product.art} accent={product.accent} />
          </div>
          <span className={styles.availability} data-instock={product.inStock}>
            <span className={styles.dot} />
            {product.inStock ? 'موجود' : 'ناموجود'}
          </span>
        </div>

        <div className={styles.body}>
          <span className={styles.brand}>{brand?.titleFa}</span>
          <h3 className={styles.name}>{product.name}</h3>
          <p className={styles.tagline}>{product.tagline}</p>

          <div className={styles.footer}>
            <div className={styles.priceWrap}>
              {product.oldPrice ? (
                <span className={styles.oldPrice}>{formatPrice(product.oldPrice)}</span>
              ) : (
                <span className={styles.priceLabel}>قیمت نمایشی</span>
              )}
              <span className={styles.price}>{formatPrice(product.price)}</span>
            </div>
            <span className={styles.cta} aria-hidden="true">
              <ArrowUpLeft size={16} strokeWidth={1.8} />
            </span>
          </div>
        </div>
      </Link>
      <span className={styles.hoverLine} aria-hidden="true" />
    </article>
  );
}
