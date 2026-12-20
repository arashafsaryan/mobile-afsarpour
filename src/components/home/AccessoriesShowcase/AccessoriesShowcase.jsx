import Link from "next/link";
import { ArrowUpLeft, Check, Sparkles } from "lucide-react";
import ProductArt from "@/components/common/ProductArt/ProductArt";
import Reveal from "@/components/common/Reveal/Reveal";
import { formatPrice, toPersianDigits } from "@/utils/format";
import styles from "./AccessoriesShowcase.module.css";

const highlights = [
  "شارژر و کابل با توان مناسب دستگاه شما",
  "هندزفری و لوازم صوتی برای استفاده روزمره",
  "گلس و قاب برای محافظت از گوشی",
];

const categoryLabels = {
  chargers: "شارژ و انرژی",
  audio: "صوتی و هندزفری",
  wearables: "پوشیدنی و جانبی",
  cases: "محافظ و گلس",
};

export default function AccessoriesShowcase({ products = [] }) {
  const pickSlugs = ["anker-65w-charger", "jbl-tune-buds", "smart-watch-band"];
  const picks = pickSlugs
    .map((slug) => products.find((product) => product.slug === slug))
    .filter(Boolean);

  return (
    <section
      className={styles.section}
      aria-labelledby="accessories-showcase-title"
    >
      <div className={styles.sectionGlow} aria-hidden="true" />

      <div className={`container ${styles.inner}`}>
        <Reveal className={styles.copy}>
          <span className={styles.eyebrow}>
            <Sparkles size={12} strokeWidth={2} aria-hidden="true" />
            <span>ACCESSORIES</span>
          </span>

          <h2 id="accessories-showcase-title" className={styles.title}>
            جزئیاتی که تجربه استفاده
            <br />
            از گوشی را <span className={styles.accent}>کامل می‌کند</span>
          </h2>

          <p className={styles.description}>
            لوازم جانبی اورجینال و مناسب، بخشی از تجربه روزمره با گوشی است. در
            فروشگاه افسرپور می‌توانید لوازم مورد نیاز خود را با راهنمایی دقیق و
            متناسب با دستگاهتان انتخاب کنید.
          </p>

          <ul className={styles.list}>
            {highlights.map((item) => (
              <li key={item} className={styles.listItem}>
                <span className={styles.check} aria-hidden="true">
                  <Check size={12} strokeWidth={3} />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className={styles.ctaWrap}>
            <Link href="/products?category=accessories" className={styles.cta}>
              <span>مشاهده لوازم جانبی</span>
              <span className={styles.ctaArrow} aria-hidden="true">
                <ArrowUpLeft size={16} strokeWidth={2} />
              </span>
            </Link>
          </div>
        </Reveal>

        <div className={styles.gallery}>
          {picks.map((product, index) => {
            const badgeText =
              categoryLabels[product.category] || "انتخاب منتخب";
            const glowColor = product.accent || "var(--accent)";

            return (
              <Reveal
                key={product.slug}
                delay={0.08 + index * 0.08}
                className={`${styles.tile} ${styles[`tile${index + 1}`]}`}
              >
                <Link
                  href={`/products/${product.slug}`}
                  className={styles.tileLink}
                  style={{ "--tile-accent": glowColor }}
                >
                  <div className={styles.tileSurfaceGlow} aria-hidden="true" />

                  <div className={styles.tileTop}>
                    <span className={styles.tileBadge}>{badgeText}</span>
                    <span className={styles.tileIndex}>
                      {toPersianDigits(`0${index + 1}`)}
                    </span>
                  </div>

                  <div className={styles.tileArt}>
                    {product.images?.[0]?.url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={product.images[0].url}
                        alt={product.name}
                        className={styles.tilePhoto}
                        loading="lazy"
                      />
                    ) : (
                      <ProductArt type={product.art} accent={product.accent} />
                    )}
                  </div>

                  <div className={styles.tileFooter}>
                    <div className={styles.tileInfo}>
                      <span className={styles.tileName}>{product.name}</span>
                      <span className={styles.tilePrice}>
                        {formatPrice(product.price)}
                      </span>
                    </div>

                    <span className={styles.tileAction} aria-hidden="true">
                      <ArrowUpLeft size={15} strokeWidth={2} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
