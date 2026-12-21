import { AlertTriangle, ImageIcon } from 'lucide-react';
import AdminBadge from '@/components/admin/ui/AdminBadge/AdminBadge';
import ProductStatus from '@/components/admin/products/ProductStatus/ProductStatus';
import ProductThumb from '@/components/admin/products/ProductThumb/ProductThumb';
import { brands } from '@/data/brands';
import { categories as defaultCategories } from '@/data/categories';
import { formatToman } from '@/utils/admin/formatPrice';
import { getDiscountPercent, getPrimaryImage, isHomepagePinned } from '@/utils/admin/productHelpers';
import styles from './ProductDetails.module.css';

/** Read-only product summary shown in the "view details" dialog. */
export default function ProductDetails({ product, categories = defaultCategories }) {
  if (!product) return null;

  const brand = brands.find((item) => item.slug === product.brand);
  const category = categories.find((item) => item.slug === product.category);
  const heroImage = getPrimaryImage(product);
  const discount = getDiscountPercent(product.price, product.oldPrice);

  return (
    <div className={styles.details}>
      {heroImage ? (
        <div className={styles.hero}>
          {/* Local preview URL selected in the admin form. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={heroImage.url} alt={`تصویر اصلی ${product.name}`} className={styles.heroImage} />
          <span className={styles.heroCaption}>
            <ImageIcon size={13} strokeWidth={2} aria-hidden="true" />
            تصویر اصلی
          </span>
        </div>
      ) : (
        <div className={styles.heroEmpty}>
          <ImageIcon size={26} strokeWidth={1.5} aria-hidden="true" />
          <span>برای این محصول هنوز تصویر واقعی انتخاب نشده است.</span>
        </div>
      )}

      <div className={styles.head}>
        <div className={styles.headText}>
          <h3 className={styles.name}>{product.name}</h3>
          <span className={styles.latin} dir="ltr">
            {product.nameLatin || '—'}
          </span>
        </div>
        <ProductThumb product={product} size="md" />
      </div>

      <div className={styles.badges}>
        <ProductStatus product={product} size="sm" showImageWarning />
      </div>

      <div className={styles.priceRow}>
        <div className={styles.priceCol}>
          <span className={styles.priceLabel}>قیمت فعلی</span>
          <strong className={styles.price}>{formatToman(product.price)}</strong>
        </div>
        {product.oldPrice ? (
          <div className={styles.priceCol}>
            <span className={styles.priceLabel}>قیمت قبلی</span>
            <span className={styles.oldPrice}>{formatToman(product.oldPrice)}</span>
          </div>
        ) : null}
        {discount ? (
          <AdminBadge tone="accent">{discount}٪ تخفیف</AdminBadge>
        ) : null}
      </div>

      <dl className={styles.metaGrid}>
        <div>
          <dt>برند</dt>
          <dd>{brand?.titleFa || product.brand || '—'}</dd>
        </div>
        <div>
          <dt>دسته‌بندی</dt>
          <dd>{category?.title || product.category || '—'}</dd>
        </div>
        <div>
          <dt>اسلاگ</dt>
          <dd dir="ltr" className={styles.mono}>
            /{product.slug}
          </dd>
        </div>
        <div>
          <dt>تعداد تصاویر</dt>
          <dd>{product.images?.length ? `${product.images.length} از ۳` : 'بدون تصویر'}</dd>
        </div>
      </dl>

      {product.tagline ? (
        <p className={styles.tagline}>«{product.tagline}»</p>
      ) : null}

      {product.shortDescription ? (
        <section className={styles.section}>
          <h4>توضیح کوتاه</h4>
          <p>{product.shortDescription}</p>
        </section>
      ) : null}

      {product.description ? (
        <section className={styles.section}>
          <h4>توضیحات کامل</h4>
          <p className={styles.longText}>{product.description}</p>
        </section>
      ) : null}

      {product.specs?.length ? (
        <section className={styles.section}>
          <h4>مشخصات فنی</h4>
          <dl className={styles.specs}>
            {product.specs.map((spec, index) => (
              <div key={`${spec.label}-${index}`} className={styles.specRow}>
                <dt>{spec.label}</dt>
                <dd>{spec.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}

      {product.colors?.length ? (
        <section className={styles.section}>
          <h4>رنگ‌ها</h4>
          <div className={styles.colors}>
            {product.colors.map((color) => (
              <AdminBadge key={color} tone="neutral">
                {color}
              </AdminBadge>
            ))}
          </div>
        </section>
      ) : null}

      {isHomepagePinned(product.slug) ? (
        <p className={styles.pinnedNote}>
          <AlertTriangle size={15} strokeWidth={1.9} aria-hidden="true" />
          این محصول در بخش ثابت صفحه اصلی استفاده می‌شود؛ حذف آن غیرفعال است و می‌توانید آن را
          بایگانی کنید.
        </p>
      ) : null}
    </div>
  );
}
