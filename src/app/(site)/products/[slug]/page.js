import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ChevronLeft,
  FileText,
  Info,
  PackageCheck,
  PackageX,
  ShieldCheck,
  SlidersHorizontal,
  Truck,
} from "lucide-react";
import ProductGallery from "@/components/products/ProductGallery/ProductGallery";
import ProductActions from "@/components/products/ProductActions/ProductActions";
import ProductCard from "@/components/products/ProductCard/ProductCard";
import SectionHeading from "@/components/common/SectionHeading/SectionHeading";
import JsonLd from "@/components/seo/JsonLd";
import {
  getPublicCatalogProduct,
  getPublicCategory,
  getRelatedCatalogProducts,
} from "@/lib/server/catalog";
import { getBrand } from "@/data/brands";
import { formatPrice, toPersianDigits } from "@/utils/format";
import { getSiteInfo } from "@/lib/server/siteInfo";
import {
  absoluteUrl,
  buildBreadcrumbSchema,
  buildGraph,
  buildProductSchema,
} from "@/lib/seo";
import styles from "./product.module.css";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getPublicCatalogProduct(slug);
  if (!product) return { title: "محصول پیدا نشد", robots: { index: false, follow: false } };

  const info = getSiteInfo();
  const brand = getBrand(product.brand);
  const category = getPublicCategory(product.category);
  const images = (product.images || []).map((image) => ({
    url: absoluteUrl(image.url),
    alt: `${product.name}${brand?.titleFa ? ` — ${brand.titleFa}` : ""}`,
  }));

  return {
    title: product.name,
    description: `${product.shortDescription} — ${info.name}، ${info.address}.`,
    keywords: [
      product.name,
      product.nameLatin,
      brand?.titleFa,
      brand?.title,
      category?.title,
      `خرید ${product.name} در دهدشت`,
    ].filter(Boolean),
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: `${product.name} | ${info.name}`,
      description: product.shortDescription,
      url: `/products/${product.slug}`,
      type: "website",
      ...(images.length ? { images } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} | ${info.name}`,
      description: product.shortDescription,
      ...(images.length ? { images: images.map((image) => image.url) } : {}),
    },
  };
}

function getDiscountPercent(price, oldPrice) {
  const current = Number(price);
  const previous = Number(oldPrice);
  if (!current || !previous || previous <= current) return null;
  const percent = Math.round(((previous - current) / previous) * 100);
  return percent > 0 ? percent : null;
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = getPublicCatalogProduct(slug);
  if (!product) notFound();

  const brand = getBrand(product.brand);
  const category = getPublicCategory(product.category);
  const related = getRelatedCatalogProducts(product, 4);
  const discountPercent = getDiscountPercent(product.price, product.oldPrice);
  const categoryHref = product.category
    ? `/products?category=${product.category}`
    : "/products";

  const breadcrumbItems = [
    { name: "خانه", path: "/" },
    { name: "فروشگاه", path: "/products" },
    ...(category?.title
      ? [{ name: category.title, path: categoryHref }]
      : []),
    { name: product.name, path: `/products/${product.slug}` },
  ];

  const jsonLd = buildGraph([
    buildProductSchema(product, {
      brandName: brand?.title || product.brand,
      categoryName: category?.title || product.category,
    }),
    buildBreadcrumbSchema(breadcrumbItems),
  ]);

  return (
    <div className={styles.page}>
      <JsonLd data={jsonLd} />

      <div className={`container ${styles.crumbs}`}>
        <nav aria-label="مسیر صفحه" className={styles.breadcrumb}>
          <Link href="/">خانه</Link>
          <ChevronLeft size={13} strokeWidth={2} aria-hidden="true" />
          <Link href="/products">فروشگاه</Link>
          {category?.title ? (
            <>
              <ChevronLeft size={13} strokeWidth={2} aria-hidden="true" />
              <Link href={categoryHref}>{category.title}</Link>
            </>
          ) : null}
          <ChevronLeft size={13} strokeWidth={2} aria-hidden="true" />
          <span aria-current="page">{product.name}</span>
        </nav>
      </div>

      <section
        className={`container ${styles.main}`}
        aria-labelledby="product-page-title"
      >
        <div className={styles.galleryColumn}>
          <ProductGallery product={product} />
        </div>

        <div className={styles.info}>
          <div className={styles.topMeta}>
            {brand?.titleFa ? (
              <span className={styles.brand}>{brand.titleFa}</span>
            ) : null}
            {category?.title ? (
              <Link href={categoryHref} className={styles.category}>
                {category.title}
              </Link>
            ) : null}
          </div>

          <div className={styles.headingBlock}>
            <h1 id="product-page-title" className={styles.title}>
              {product.name}
            </h1>
            {product.nameLatin ? (
              <span className={styles.latin} dir="ltr">
                {product.nameLatin}
              </span>
            ) : null}
          </div>

          <div className={styles.priceCard}>
            <div className={styles.priceRow}>
              <span className={styles.price}>{formatPrice(product.price)}</span>
              {product.oldPrice ? (
                <span className={styles.oldPrice}>
                  {formatPrice(product.oldPrice)}
                </span>
              ) : null}
              {discountPercent ? (
                <span className={styles.discountBadge}>
                  {toPersianDigits(discountPercent)}٪ تخفیف
                </span>
              ) : null}
            </div>

            <div className={styles.statusRow}>
              <span
                className={styles.status}
                data-instock={Boolean(product.inStock)}
              >
                {product.inStock ? (
                  <PackageCheck size={15} strokeWidth={2} aria-hidden="true" />
                ) : (
                  <PackageX size={15} strokeWidth={2} aria-hidden="true" />
                )}
                <span>
                  {product.inStock
                    ? "موجود در فروشگاه"
                    : "ناموجود — برای موجودی تماس بگیرید"}
                </span>
              </span>

              <span className={styles.statusMuted}>
                <Truck size={15} strokeWidth={1.8} aria-hidden="true" />
                <span>تحویل حضوری در دهدشت</span>
              </span>
            </div>
          </div>

          {product.shortDescription ? (
            <p className={styles.shortDescription}>
              {product.shortDescription}
            </p>
          ) : null}

          {product.colors?.length ? (
            <div className={styles.colors}>
              <span className={styles.colorsLabel}>رنگ‌های قابل بررسی:</span>
              <div className={styles.colorChips}>
                {product.colors.map((color) => (
                  <span key={color} className={styles.colorChip}>
                    <span className={styles.colorDot} aria-hidden="true" />
                    <span>{color}</span>
                  </span>
                ))}
              </div>
            </div>
          ) : null}

          <div className={styles.actionsWrap}>
            <ProductActions product={product} />
          </div>

          <div className={styles.promise}>
            <div className={styles.promiseItem}>
              <span className={styles.promiseIcon} aria-hidden="true">
                <ShieldCheck size={16} strokeWidth={1.9} />
              </span>
              <span>بررسی سلامت و وضعیت دستگاه پیش از تحویل</span>
            </div>
            <div className={styles.promiseItem}>
              <span className={styles.promiseIcon} aria-hidden="true">
                <PackageCheck size={16} strokeWidth={1.9} />
              </span>
              <span>
                راهنمایی دقیق برای انتخاب شارژر، گلس و لوازم جانبی مناسب
              </span>
            </div>
          </div>
        </div>
      </section>

      <section
        className={`container ${styles.details}`}
        aria-label="مشخصات و توضیحات محصول"
      >
        {product.specs?.length ? (
          <div className={styles.specsBlock}>
            <div className={styles.blockHeader}>
              <span className={styles.blockIcon} aria-hidden="true">
                <SlidersHorizontal size={16} strokeWidth={1.9} />
              </span>
              <h2 className={styles.blockTitle}>مشخصات فنی</h2>
            </div>

            <dl className={styles.specs}>
              {product.specs.map((spec) => (
                <div key={spec.label} className={styles.specRow}>
                  <dt className={styles.specLabel}>{spec.label}</dt>
                  <dd className={styles.specValue}>{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        ) : null}

        <div className={styles.descBlock}>
          <div className={styles.blockHeader}>
            <span className={styles.blockIcon} aria-hidden="true">
              <FileText size={16} strokeWidth={1.9} />
            </span>
            <h2 className={styles.blockTitle}>توضیحات محصول</h2>
          </div>

          <p className={styles.description}>{product.description}</p>

          <div className={styles.descNote}>
            <Info
              size={16}
              strokeWidth={1.9}
              className={styles.noteIcon}
              aria-hidden="true"
            />
            <p className={styles.descNoteText}>
              مشخصات و قیمت نمایش‌داده‌شده قابل به‌روزرسانی هستند؛ برای استعلام
              موجودی لحظه‌ای یا مشاوره پیش از خرید، مستقیماً با فروشگاه تماس
              بگیرید.
            </p>
          </div>
        </div>
      </section>

      {related.length ? (
        <section
          className={`container ${styles.related}`}
          aria-label="محصولات مرتبط"
        >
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
