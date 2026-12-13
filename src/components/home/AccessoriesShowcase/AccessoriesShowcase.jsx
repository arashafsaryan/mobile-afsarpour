import Link from 'next/link';
import { ArrowUpLeft, Check } from 'lucide-react';
import ProductArt from '@/components/common/ProductArt/ProductArt';
import Reveal from '@/components/common/Reveal/Reveal';
import { products } from '@/data/products';
import { formatPrice } from '@/utils/format';
import styles from './AccessoriesShowcase.module.css';

const highlights = [
  'شارژر و کابل با توان مناسب دستگاه شما',
  'هندزفری و لوازم صوتی برای استفاده روزمره',
  'گلس و قاب برای محافظت از گوشی',
];

export default function AccessoriesShowcase() {
  const pickSlugs = ['anker-65w-charger', 'jbl-tune-buds', 'smart-watch-band'];
  const picks = pickSlugs
    .map((slug) => products.find((product) => product.slug === slug))
    .filter(Boolean);

  return (
    <section className={styles.section} aria-label="لوازم جانبی منتخب">
      <div className={`container ${styles.inner}`}>
        <Reveal className={styles.copy}>
          <span className={styles.eyebrow}>ACCESSORIES</span>
          <h2 className={styles.title}>
            جزئیاتی که تجربه استفاده
            <br />
            از گوشی را کامل می‌کند
          </h2>
          <p className={styles.description}>
            لوازم جانبی اورجینال و مناسب، بخشی از تجربه روزمره با گوشی است. در فروشگاه افسرپور
            می‌توانید لوازم مورد نیاز خود را با راهنمایی انتخاب کنید.
          </p>

          <ul className={styles.list}>
            {highlights.map((item) => (
              <li key={item} className={styles.listItem}>
                <span className={styles.check}>
                  <Check size={12} strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <Link href="/products?category=accessories" className={styles.cta}>
            مشاهده لوازم جانبی
            <ArrowUpLeft size={16} strokeWidth={1.9} />
          </Link>
        </Reveal>

        <div className={styles.gallery}>
          {picks.map((product, index) => (
            <Reveal
              key={product.slug}
              delay={0.1 + index * 0.08}
              className={`${styles.tile} ${styles[`tile${index + 1}`]}`}
            >
              <Link href={`/products/${product.slug}`} className={styles.tileLink}>
                <span className={styles.tileArt}>
                  <ProductArt type={product.art} accent={product.accent} />
                </span>
                <span className={styles.tileInfo}>
                  <span className={styles.tileName}>{product.name}</span>
                  <span className={styles.tilePrice}>{formatPrice(product.price)}</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
