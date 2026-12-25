import ProductExplorer from '@/components/products/ProductExplorer/ProductExplorer';
import VpnPromoCard from '@/components/vpn/VpnPromoCard/VpnPromoCard';
import JsonLd from '@/components/seo/JsonLd';
import { getSiteInfo } from '@/lib/server/siteInfo';
import { getPublicCatalog, getPublicCategories } from '@/lib/server/catalog';
import { absoluteUrl, buildBreadcrumbSchema, buildGraph } from '@/lib/seo';
import styles from './products.module.css';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'فروشگاه محصولات',
  description:
    'فهرست گوشی موبایل، شارژر، هندزفری، گلس، قاب و لوازم جانبی در فروشگاه موبایل افسرپور دهدشت. قیمت و موجودی به‌روز را ببینید.',
  keywords: ['خرید گوشی دهدشت', 'لوازم جانبی موبایل دهدشت', 'فروشگاه موبایل دهدشت', 'قیمت گوشی'],
  alternates: { canonical: '/products' },
  openGraph: {
    title: 'فروشگاه محصولات | موبایل افسرپور',
    description:
      'گوشی موبایل، شارژر، هندزفری، گلس، قاب و لوازم جانبی در فروشگاه موبایل افسرپور دهدشت.',
    url: '/products',
  },
};

export default async function ProductsPage({ searchParams }) {
  const info = getSiteInfo();
  const params = await searchParams;
  const products = getPublicCatalog();
  const categories = getPublicCategories();
  const initialCategory = categories.some((item) => item.slug === params?.category)
    ? params.category
    : 'all';

  const graph = buildGraph([
    buildBreadcrumbSchema([
      { name: 'خانه', path: '/' },
      { name: 'فروشگاه', path: '/products' },
    ]),
    {
      '@type': 'CollectionPage',
      '@id': absoluteUrl('/products#page'),
      name: 'فروشگاه محصولات موبایل افسرپور',
      description: 'فهرست محصولات فروشگاه موبایل افسرپور در دهدشت',
      url: absoluteUrl('/products'),
      isPartOf: { '@id': `${info.url}/#website` },
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: products.length,
        itemListElement: products.slice(0, 50).map((product, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: product.name,
          url: absoluteUrl(`/products/${product.slug}`),
        })),
      },
    },
  ]);

  return (
    <div className={styles.page}>
      <JsonLd data={graph} />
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
            <span className={styles.metaItem}>{info.address}</span>
            <span className={styles.metaDivider} aria-hidden="true" />
            <span className={styles.metaItem} dir="ltr">
              {info.phoneDisplay}
            </span>
          </div>
        </div>
      </section>

      <section className={`container ${styles.body}`}>
        <VpnPromoCard />
        <ProductExplorer
          products={products}
          categories={categories}
          initialCategory={initialCategory}
          initialQuery={params?.q || ''}
        />
        <p className={styles.disclaimer}>
          قیمت‌ها و موجودی به‌طور دوره‌ای به‌روزرسانی می‌شوند؛ برای تأیید موجودی و قیمت نهایی، با
          فروشگاه در تماس باشید.
        </p>
      </section>
    </div>
  );
}
