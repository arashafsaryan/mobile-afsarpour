"use client";

import Link from "next/link";
import { ArrowLeft, Info } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading/SectionHeading";
import ProductCard from "@/components/products/ProductCard/ProductCard";
import styles from "./FeaturedProducts.module.css";

export default function FeaturedProducts({ products = [] }) {
  const featured = Array.isArray(products) ? products.slice(0, 4) : [];

  if (featured.length === 0) {
    return null;
  }

  return (
    <section
      id="featured"
      className={styles.section}
      aria-labelledby="featured-heading"
    >
      <div className={styles.topGlow} aria-hidden="true" />

      <div className="container">
        <div id="featured-heading">
          <SectionHeading
            eyebrow="SELECTED DEVICES"
            title="انتخاب‌های ویژه فروشگاه"
            description="گوشی‌ها و لوازم جانبی‌ای که بیشترین توجه مشتریان را جلب کرده‌اند. برای استعلام موجودی لحظه‌ای و قیمت نهایی، پیام بدهید."
            action={
              <Link href="/products" className={styles.viewAll}>
                <span>همه محصولات</span>
                <span className={styles.arrowWrap} aria-hidden="true">
                  <ArrowLeft
                    size={16}
                    strokeWidth={2}
                    className={styles.arrowIcon}
                  />
                </span>
              </Link>
            }
          />
        </div>

        <div className={styles.grid}>
          {featured.map((product, index) => (
            <div
              key={product.slug}
              className={styles.gridItem}
              style={{ "--enter-delay": `${index * 70}ms` }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        <div className={styles.disclaimerWrap}>
          <p className={styles.disclaimer}>
            <Info
              size={14}
              strokeWidth={1.8}
              className={styles.disclaimerIcon}
              aria-hidden="true"
            />
            <span>
              قیمت‌ها و موجودی به‌طور دوره‌ای به‌روزرسانی می‌شوند؛ برای تأیید نهایی با
              فروشگاه تماس بگیرید.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
