import { ArrowUpLeft, ImageOff, RefreshCw, Sparkles } from 'lucide-react';
import AdminBadge from '@/components/admin/ui/AdminBadge/AdminBadge';
import { brands } from '@/data/brands';
import { categories as defaultCategories } from '@/data/categories';
import { formatToman, parseAmount } from '@/utils/admin/formatPrice';
import { getDiscountPercent, getPrimaryImage } from '@/utils/admin/productHelpers';
import styles from './ProductPreview.module.css';

/**
 * Live preview of how the product can appear in the public storefront.
 * It is read-only and never changes the public pages.
 */
export default function ProductPreview({ product, categories = defaultCategories }) {
  const brand = brands.find((item) => item.slug === product.brand);
  const category = categories.find((item) => item.slug === product.category);
  const mainImage = getPrimaryImage(product);
  const price = parseAmount(product.price);
  const oldPrice = parseAmount(product.oldPrice);
  const discount = getDiscountPercent(price, oldPrice);
  const hasSpecs = Array.isArray(product.specs)
    ? product.specs.filter((spec) => spec.label?.trim() && spec.value?.trim())
    : [];
  const colors = Array.isArray(product.colors) ? product.colors.filter(Boolean) : [];

  return (
    <aside className={styles.preview} aria-label="پیش‌نمایش محصول در فروشگاه">
      <div className={styles.previewHeader}>
        <div>
          <span className={styles.eyebrow}>
            <Sparkles size={13} strokeWidth={2} aria-hidden="true" />
            پیش‌نمایش فروشگاه
          </span>
          <h2 className={styles.title}>کارت محصول</h2>
        </div>
        <span className={styles.live}>
          <RefreshCw size={12} strokeWidth={2.2} aria-hidden="true" />
          به‌روزرسانی زنده
        </span>
      </div>

      <article className={styles.card}>
        <div className={styles.media}>
          <span className={styles.mediaGlow} aria-hidden="true" />

          {(product.isNew || product.featured) && (
            <div className={styles.badges}>
              {product.isNew ? <span className={styles.badgeNew}>جدید</span> : null}
              {product.featured ? <span className={styles.badgeFeatured}>ویژه</span> : null}
            </div>
          )}

          {mainImage ? (
            // Local preview URL selected in the admin form.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={mainImage.url}
              alt={`تصویر اصلی ${product.name || 'محصول'}`}
              className={styles.image}
            />
          ) : (
            <div className={styles.placeholder}>
              <ImageOff size={30} strokeWidth={1.4} aria-hidden="true" />
              <span>تصویر اصلی انتخاب نشده است</span>
            </div>
          )}

          <span className={styles.availability} data-instock={product.inStock}>
            <span className={styles.availabilityDot} aria-hidden="true" />
            {product.inStock ? 'موجود' : 'ناموجود'}
          </span>
        </div>

        <div className={styles.body}>
          <div className={styles.metaRow}>
            {brand?.titleFa ? <span className={styles.brand}>{brand.titleFa}</span> : null}
            {category?.title ? <span className={styles.category}>{category.title}</span> : null}
          </div>

          <h3 className={styles.name}>{product.name?.trim() || 'نام محصول'}</h3>
          {product.nameLatin?.trim() ? (
            <span className={styles.latin} dir="ltr">
              {product.nameLatin}
            </span>
          ) : null}
          {product.tagline?.trim() ? (
            <p className={styles.tagline}>{product.tagline}</p>
          ) : null}

          <p className={styles.shortDescription}>
            {product.shortDescription?.trim() ||
              'توضیح کوتاه محصول پس از تکمیل فرم، اینجا نمایش داده می‌شود.'}
          </p>

          <div className={styles.footer}>
            <div className={styles.priceWrap}>
              {oldPrice ? (
                <span className={styles.oldPrice}>{formatToman(oldPrice)}</span>
              ) : (
                <span className={styles.priceLabel}>استعلام روز</span>
              )}
              <span className={styles.price}>
                {price ? formatToman(price) : 'قیمت ثبت نشده'}
              </span>
            </div>
            <span className={styles.cta} aria-hidden="true">
              <ArrowUpLeft size={16} strokeWidth={2} />
            </span>
          </div>
        </div>
      </article>

      <div className={styles.summary}>
        <div className={styles.summaryRow}>
          <span>وضعیت نمایش</span>
          <div className={styles.summaryBadges}>
            {product.inStock ? (
              <AdminBadge tone="success" size="sm" dot>
                موجود
              </AdminBadge>
            ) : (
              <AdminBadge tone="danger" size="sm" dot>
                ناموجود
              </AdminBadge>
            )}
            {product.featured ? (
              <AdminBadge tone="accent" size="sm">
                ویژه
              </AdminBadge>
            ) : null}
            {product.isNew ? (
              <AdminBadge tone="info" size="sm">
                جدید
              </AdminBadge>
            ) : null}
            {discount ? (
              <AdminBadge tone="purple" size="sm">
                {discount}٪ تخفیف
              </AdminBadge>
            ) : null}
          </div>
        </div>

        <div className={styles.summaryBlock}>
          <span className={styles.summaryLabel}>
            مشخصات فنی ({hasSpecs.length} مشخصه)
          </span>
          {hasSpecs.length > 0 ? (
            <dl className={styles.specs}>
              {hasSpecs.slice(0, 4).map((spec, index) => (
                <div key={`${spec.label}-${index}`} className={styles.specRow}>
                  <dt>{spec.label}</dt>
                  <dd>{spec.value}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className={styles.emptyText}>هنوز مشخصه‌ای اضافه نشده است.</p>
          )}
          {hasSpecs.length > 4 ? (
            <span className={styles.moreText}>
              و {hasSpecs.length - 4} مشخصه دیگر در صفحه محصول
            </span>
          ) : null}
        </div>

        <div className={styles.summaryBlock}>
          <span className={styles.summaryLabel}>رنگ‌ها ({colors.length})</span>
          {colors.length > 0 ? (
            <div className={styles.colors}>
              {colors.map((color, index) => (
                <span key={`${color}-${index}`} className={styles.colorChip}>
                  {color}
                </span>
              ))}
            </div>
          ) : (
            <p className={styles.emptyText}>هنوز رنگی اضافه نشده است.</p>
          )}
        </div>
      </div>

      <p className={styles.footnote}>
        این پیش‌نمایش برای بررسی اطلاعات است؛ پس از ذخیره، محصول در فروشگاه عمومی نمایش داده می‌شود.
      </p>
    </aside>
  );
}
