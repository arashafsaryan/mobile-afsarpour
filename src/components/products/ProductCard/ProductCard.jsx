import Image from "next/image";
import Link from "next/link";
import { ArrowUpLeft } from "lucide-react";
import ProductArt from "@/components/common/ProductArt/ProductArt";
import { getBrand } from "@/data/brands";
import { formatPrice } from "@/utils/format";
import styles from "./ProductCard.module.css";

export default function ProductCard({ product, priority = false }) {
  if (!product) return null;

  const brand = getBrand(product.brand);
  const mainImage = product.images?.[0]?.url || "";
  const isFeatured = Boolean(product.featured);
  const isNew = Boolean(product.isNew);
  const isInStock = Boolean(product.inStock);

  return (
    <article className={styles.card} data-featured={isFeatured}>
      <Link
        href={`/products/${product.slug}`}
        className={styles.link}
        aria-label={`${product.name}${brand?.titleFa ? ` — ${brand.titleFa}` : ""}`}
      >
        <div className={styles.media}>
          <span className={styles.mediaGlow} aria-hidden="true" />

          {(isNew || isFeatured) && (
            <div className={styles.badges}>
              {isNew ? <span className={styles.badgeNew}>جدید</span> : null}
              {isFeatured ? (
                <span className={styles.badgeFeatured}>ویژه</span>
              ) : null}
            </div>
          )}

          <div
            className={styles.artWrap}
            data-priority={priority}
            data-photo={Boolean(mainImage)}
          >
            {mainImage ? (
              <Image
                src={mainImage}
                alt={product.name}
                fill
                sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 320px"
                className={styles.photo}
                priority={priority}
              />
            ) : (
              <ProductArt type={product.art} accent={product.accent} />
            )}
          </div>

          <span className={styles.availability} data-instock={isInStock}>
            <span className={styles.dot} aria-hidden="true" />
            <span>{isInStock ? "موجود" : "ناموجود"}</span>
          </span>
        </div>

        <div className={styles.body}>
          {brand?.titleFa ? (
            <span className={styles.brand}>{brand.titleFa}</span>
          ) : null}
          <h3 className={styles.name}>{product.name}</h3>
          {product.tagline ? (
            <p className={styles.tagline}>{product.tagline}</p>
          ) : null}

          <div className={styles.footer}>
            <div className={styles.priceWrap}>
              {product.oldPrice ? (
                <span className={styles.oldPrice}>
                  {formatPrice(product.oldPrice)}
                </span>
              ) : (
                <span className={styles.priceLabel}>استعلام روز</span>
              )}
              <span className={styles.price}>{formatPrice(product.price)}</span>
            </div>

            <span className={styles.cta} aria-hidden="true">
              <ArrowUpLeft
                size={16}
                strokeWidth={2}
                className={styles.ctaIcon}
              />
            </span>
          </div>
        </div>
      </Link>

      <span className={styles.hoverLine} aria-hidden="true" />
    </article>
  );
}
