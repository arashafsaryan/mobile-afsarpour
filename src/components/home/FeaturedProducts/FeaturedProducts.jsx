"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, Info } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading/SectionHeading";
import ProductCard from "@/components/products/ProductCard/ProductCard";
import styles from "./FeaturedProducts.module.css";

const EASE_LUXURY = [0.16, 1, 0.3, 1];

export default function FeaturedProducts({ products = [] }) {
  const prefersReduced = useReducedMotion();
  const featured = Array.isArray(products) ? products.slice(0, 4) : [];

  if (!Array.isArray(featured) || featured.length === 0) {
    return null;
  }

  const gridVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: prefersReduced ? 0 : 0.08,
        delayChildren: prefersReduced ? 0 : 0.06,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: prefersReduced ? 0 : 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.65,
        ease: EASE_LUXURY,
      },
    },
  };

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

        <motion.div
          className={styles.grid}
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: "some" }}
        >
          {featured.map((product) => (
            <motion.div
              key={product.slug}
              className={styles.gridItem}
              variants={cardVariants}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>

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
