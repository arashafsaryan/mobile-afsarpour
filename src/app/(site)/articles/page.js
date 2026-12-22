import Link from 'next/link';
import { ArrowLeft, BookOpen, Code2, Cpu, Sparkles } from 'lucide-react';
import ArticlesExplorer from '@/components/articles/ArticlesExplorer/ArticlesExplorer';
import JsonLd from '@/components/seo/JsonLd';
import { getPublicArticles } from '@/lib/server/catalog';
import { site } from '@/config/site';
import { absoluteUrl, buildBreadcrumbSchema, buildGraph } from '@/lib/seo';
import styles from './articles.module.css';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'مقالات آموزشی موبایل | راهنمای مشکلات سخت‌افزاری و نرم‌افزاری',
  description:
    'مقالات آموزشی موبایل افسرپور را بخوانید: راهنمای آب‌خوردگی، خاموش شدن گوشی، باتری، فلش، اپل آیدی، رفع کندی و مدیریت اطلاعات گوشی.',
  keywords: [
    'مقالات موبایل',
    'آموزش تعمیر موبایل',
    'رفع مشکل گوشی',
    'گوشی آب خورده',
    'فلش گوشی',
    'اپل آیدی',
    'تعمیرات موبایل دهدشت',
  ],
  alternates: { canonical: '/articles' },
  openGraph: {
    title: 'مقالات آموزشی موبایل | موبایل افسرپور',
    description: 'راهنمای کاربردی مشکلات سخت‌افزاری و نرم‌افزاری گوشی از موبایل افسرپور.',
    url: '/articles',
  },
};

export default async function ArticlesPage({ searchParams }) {
  const params = (await searchParams) || {};
  const initialCategory = Array.isArray(params.category) ? params.category[0] : params.category;
  const initialQuery = Array.isArray(params.q) ? params.q[0] : params.q || '';
  const articles = getPublicArticles();

  const hardwareCount = articles.filter((article) => article.category === 'hardware').length;
  const softwareCount = articles.filter((article) => article.category === 'software').length;

  const graph = buildGraph([
    buildBreadcrumbSchema([
      { name: 'خانه', path: '/' },
      { name: 'مقالات آموزشی', path: '/articles' },
    ]),
    {
      '@type': 'CollectionPage',
      '@id': `${absoluteUrl('/articles')}#collection`,
      name: 'مقالات آموزشی موبایل افسرپور',
      url: absoluteUrl('/articles'),
      inLanguage: 'fa-IR',
      isPartOf: { '@id': `${site.url}/#website` },
      about: ['تعمیرات موبایل', 'مشکلات نرم‌افزاری گوشی', 'مشکلات سخت‌افزاری گوشی'],
    },
  ]);

  return (
    <>
      <JsonLd data={graph} />

      <section className={styles.hero} aria-labelledby="articles-hero-title">
        <div className={styles.heroBackdrop} aria-hidden="true">
          <span className={styles.heroGlow} />
          <span className={styles.heroGlow2} />
        </div>
        <div className={`container ${styles.heroInner}`}>
          <nav className={styles.breadcrumb} aria-label="مسیر صفحه">
            <Link href="/">خانه</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">مقالات آموزشی</span>
          </nav>

          <span className={styles.eyebrow}>
            <Sparkles size={13} strokeWidth={2} aria-hidden="true" />
            AFSARPOUR JOURNAL
          </span>

          <h1 id="articles-hero-title" className={styles.title}>
            مقالات آموزشی
            <span className={styles.titleAccent}> برای گوشی شما</span>
          </h1>

          <p className={styles.lead}>
            مشکل گوشی‌تان را جستجو کنید و مقاله مربوط به آن را بخوانید. این راهنماها را طوری
            نوشته‌ایم که پیش از مراجعه به تعمیرگاه، بدانید مشکل چیست و چه کاری درست است.
          </p>

          <div className={styles.stats}>
            <span className={styles.stat}>
              <BookOpen size={17} strokeWidth={1.9} aria-hidden="true" />
              <strong>{articles.length.toLocaleString('fa-IR')}</strong>
              مقاله آموزشی
            </span>
            <Link href="/articles?category=hardware" className={styles.statLink}>
              <Cpu size={16} strokeWidth={1.9} aria-hidden="true" />
              {hardwareCount.toLocaleString('fa-IR')} مقاله سخت‌افزار
              <ArrowLeft size={14} strokeWidth={2} aria-hidden="true" />
            </Link>
            <Link href="/articles?category=software" className={styles.statLink}>
              <Code2 size={16} strokeWidth={1.9} aria-hidden="true" />
              {softwareCount.toLocaleString('fa-IR')} مقاله نرم‌افزار
              <ArrowLeft size={14} strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.content}>
        <div className="container">
          <ArticlesExplorer
            articles={articles}
            initialCategory={initialCategory || 'all'}
            initialQuery={initialQuery}
          />
        </div>
      </section>
    </>
  );
}
