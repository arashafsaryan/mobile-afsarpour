import Link from "next/link";
import { brands } from "@/data/brands";
import styles from "./BrandStrip.module.css";

export default function BrandStrip() {
  if (!Array.isArray(brands) || brands.length === 0) {
    return null;
  }

  const loop = [...brands, ...brands];

  return (
    <section
      id="brands"
      className={styles.section}
      aria-label="برندهای موجود در فروشگاه"
    >
      <div className={styles.topGlow} aria-hidden="true" />

      <div className="container">
        <div className={styles.head}>
          <div className={styles.titleGroup}>
            <span className={styles.badge}>برندهای تحت پوشش</span>
            <h2 className={styles.label}>
              <span className={styles.line} aria-hidden="true" />
              برندهایی که در فروشگاه بررسی و پشتیبانی می‌کنیم
            </h2>
          </div>

          <p className={styles.note}>
            تنوع مدل‌ها و قطعات موجود بر اساس موجودی روز فروشگاه و کارگاه است.
          </p>
        </div>
      </div>

      <div className={styles.marquee} dir="ltr">
        <div className={styles.track}>
          {loop.map((brand, index) => {
            const isDuplicate = index >= brands.length;
            const href = brand.slug
              ? `/products?brand=${encodeURIComponent(brand.slug)}`
              : null;

            return (
              <div
                className={styles.slot}
                key={`${brand.slug || brand.wordmark}-${index}`}
                aria-hidden={isDuplicate || undefined}
              >
                {href && !isDuplicate ? (
                  <Link href={href} className={styles.item}>
                    <span className={styles.wordmark}>{brand.wordmark}</span>
                    {brand.category ? (
                      <span className={styles.meta}>{brand.category}</span>
                    ) : null}
                  </Link>
                ) : (
                  <span className={styles.item} tabIndex={-1}>
                    <span className={styles.wordmark}>{brand.wordmark}</span>
                    {brand.category ? (
                      <span className={styles.meta}>{brand.category}</span>
                    ) : null}
                  </span>
                )}

                <span className={styles.separator} aria-hidden="true">
                  <span className={styles.diamond} />
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
