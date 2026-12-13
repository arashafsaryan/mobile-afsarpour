import { brands } from '@/data/brands';
import styles from './BrandStrip.module.css';

export default function BrandStrip() {
  const loop = [...brands, ...brands];

  return (
    <section id="brands" className={styles.section} aria-label="برندهای موجود در فروشگاه">
      <div className="container">
        <div className={styles.head}>
          <span className={styles.label}>
            <span className={styles.line} aria-hidden="true" />
            برندهایی که در فروشگاه بررسی می‌کنیم
          </span>
          <span className={styles.note}>تنوع برندها به موجودی فروشگاه بستگی دارد.</span>
        </div>
      </div>

      <div className={styles.marquee}>
        <div className={styles.track}>
          {loop.map((brand, index) => (
            <span className={styles.item} key={`${brand.slug}-${index}`} aria-hidden={index >= brands.length}>
              {brand.wordmark}
            </span>
          ))}
        </div>
        <div className={styles.fadeStart} aria-hidden="true" />
        <div className={styles.fadeEnd} aria-hidden="true" />
      </div>
    </section>
  );
}
