import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronLeft, PackageCheck, PackageX, ShieldCheck, Truck } from 'lucide-react';
import ProductGallery from '@/components/products/ProductGallery/ProductGallery';
import ProductActions from '@/components/products/ProductActions/ProductActions';
import ProductCard from '@/components/products/ProductCard/ProductCard';
import SectionHeading from '@/components/common/SectionHeading/SectionHeading';
import { getProduct, getRelatedProducts, products } from '@/data/products';
import { getBrand } from '@/data/brands';
import { getCategory } from '@/data/categories';
import { formatPrice } from '@/utils/format';
import { site } from '@/config/site';
import styles from './product.module.css';

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: 'محصول پیدا نشد' };

  return {
    title: product.name,
    description: `${product.shortDescription} — ${site.name}، ${site.address}.`,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: `${product.name} | ${site.name}`,
      description: product.shortDescription,
      url: `/products/${product.slug}`,
    },
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const brand = getBrand(product.brand);
  const category = getCategory(product.category);
  const related = getRelatedProducts(product, 4);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.shortDescription,
    brand: { '@type': 'Brand', name: brand?.title || product.brand },
    offers: {
      '@type': 'Offer',
      price: product.price,
      priceCurrency: 'IRR',
      availability: product.inStock
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
      seller: { '@type': 'Organization', name: site.name },
    },
  };

  return (
    <div className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className={`container ${styles.crumbs}`}>
        <nav aria-label="مسیر صفحه" className={styles.breadcrumb}>
          <Link href="/">خانه</Link>
          <ChevronLeft size={13} strokeWidth={2} aria-hidden="true" />
          <Link href="/products">فروشگاه</Link>
          <ChevronLeft size={13} strokeWidth={2} aria-hidden="true" />
          <Link href={`/products?category=${product.category}`}>{category?.title}</Link>
          <ChevronLeft size={13} strokeWidth={2} aria-hidden="true" />
          <span aria-current="page">{product.name}</span>
        </nav>
      </div>

      <section className={`container ${styles.main}`}>
        <ProductGallery product={product} />

        <div className={styles.info}>
          <div className={styles.topMeta}>
            <span className={styles.brand}>{brand?.titleFa}</span>
            <span className={styles.category}>{category?.title}</span>
          </div>

          <h1 className={styles.title}>{product.name}</h1>
          <span className={styles.latin} dir="ltr">
            {product.nameLatin}
          </span>

          <div className={styles.priceRow}>
            <span className={styles.price}>{formatPrice(product.price)}</span>
            {product.oldPrice ? (
              <span className={styles.oldPrice}>{formatPrice(product.oldPrice)}</span>
            ) : null}
          </div>

          <div className={styles.statusRow}>
            <span className={styles.status} data-instock={product.inStock}>
              {product.inStock ? (
                <PackageCheck size={14} strokeWidth={1.9} />
              ) : (
                <PackageX size={14} strokeWidth={1.9} />
              )}
              {product.inStock ? 'موجود در فروشگاه' : 'ناموجود — برای موجودی تماس بگیرید'}
            </span>
            <span className={styles.statusMuted}>
              <Truck size={14} strokeWidth={1.7} />
              تحویل حضوری در دهدشت
            </span>
          </div>

          <p className={styles.shortDescription}>{product.shortDescription}</p>

          {product.colors?.length ? (
            <div className={styles.colors}>
              <span className={styles.colorsLabel}>رنگ‌های قابل بررسی:</span>
              <div className={styles.colorChips}>
                {product.colors.map((color) => (
                  <span key={color} className={styles.colorChip}>
                    {color}
                  </span>
                ))}
              </div>
            </div>
          ) : null}

          <ProductActions product={product} />

          <div className={styles.promise}>
            <span className={styles.promiseItem}>
              <ShieldCheck size={15} strokeWidth={1.8} />
              بررسی وضعیت دستگاه پیش از تحویل
            </span>
            <span className={styles.promiseItem}>
              <PackageCheck size={15} strokeWidth={1.8} />
              راهنمایی برای لوازم جانبی مناسب
            </span>
          </div>
        </div>
      </section>

      <section className={`container ${styles.details}`}>
        <div className={styles.specsBlock}>
          <h2 className={styles.blockTitle}>مشخصات فنی</h2>
          <dl className={styles.specs}>
            {product.specs.map((spec) => (
              <div key={spec.label} className={styles.specRow}>
                <dt className={styles.specLabel}>{spec.label}</dt>
                <dd className={styles.specValue}>{spec.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className={styles.descBlock}>
          <h2 className={styles.blockTitle}>توضیحات محصول</h2>
          <p className={styles.description}>{product.description}</p>
          <p className={styles.descNote}>
            مشخصات و قیمت این صفحه نمونه و قابل ویرایش است. برای تأیید اطلاعات نهایی، با فروشگاه
            تماس بگیرید.
          </p>
        </div>
      </section>

      {related.length ? (
        <section className={`container ${styles.related}`}>
          <SectionHeading
            eyebrow="YOU MAY ALSO LIKE"
            title="محصولات مرتبط"
            description="نمونه‌های دیگری که ممکن است به آن‌ها علاقه داشته باشید."
          />
          <div className={styles.relatedGrid}>
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
