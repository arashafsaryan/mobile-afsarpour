import ProductExplorer from '@/components/products/ProductExplorer/ProductExplorer';
import { site } from '@/config/site';
import { getCategory } from '@/data/categories';
import styles from './products.module.css';

export const metadata = {
  title: 'فروشگاه محصولات',
  description:
    'فهرست گوشی موبایل، شارژر، هندزفری، گلس، قاب و لوازم جانبی در فروشگاه موبایل افسرپور دهدشت.',
  alternates: { canonical: '/products' },
};

export default async function ProductsPage({ searchParams }) {
  const params = await searchParams;
  const initialCategory = getCategory(params?.category) ? params.category : 'all';

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroGlow} aria-hidden="true" />
        <div className={`container ${styles.heroInner}`}>
          <span className={styles.eyebrow}>THE STORE</span>
          <h1 className={styles.title}>فروشگاه موبایل افسرپور</h1>
          <p className={styles.lead}>
            گوشی، قطعات و لوازم جانبی؛ با امکان جستجو، فیلتر برند و مرتب‌سازی قیمت. برای موجودی و
            قیمت نهایی، در واتس‌اپ پیام بدهید.
          </p>
          <div className={styles.metaRow}>
            <span className={styles.metaItem}>{site.address}</span>
            <span className={styles.metaDivider} aria-hidden="true" />
            <span className={styles.metaItem} dir="ltr">
              {site.phoneDisplay}
            </span>
          </div>
        </div>
      </section>

      <section className={`container ${styles.body}`}>
        <ProductExplorer initialCategory={initialCategory} initialQuery={params?.q || ''} />
        <p className={styles.disclaimer}>
          محصولات و قیمت‌های این صفحه نمونه‌های قابل ویرایش هستند و به‌عنوان قیمت قطعی فروشگاه
          اعلام نمی‌شوند. برای تأیید موجودی و قیمت، با فروشگاه در تماس باشید.
        </p>
      </section>
    </div>
  );
}
