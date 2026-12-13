import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading/SectionHeading';
import ProductCard from '@/components/products/ProductCard/ProductCard';
import { getFeaturedProducts } from '@/data/products';
import styles from './FeaturedProducts.module.css';

export default function FeaturedProducts() {
  const featured = getFeaturedProducts(4);

  return (
    <section id="featured" className={styles.section}>
      <div className="container">
        <SectionHeading
          eyebrow="SELECTED DEVICES"
          title="انتخاب‌های ویژه فروشگاه"
          description="گوشی‌ها و لوازم جانبی‌ای که بیشترین توجه مشتریان را جلب کرده‌اند. برای موجودی و قیمت نهایی، پیام بدهید."
          action={
            <Link href="/products" className={styles.viewAll}>
              همه محصولات
              <ArrowLeft size={16} strokeWidth={1.8} />
            </Link>
          }
        />

        <div className={styles.grid}>
          {featured.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>

        <p className={styles.disclaimer}>
          قیمت‌ها نمایشی و قابل ویرایش هستند و به‌عنوان قیمت قطعی فروشگاه اعلام نمی‌شوند.
        </p>
      </div>
    </section>
  );
}
