import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  BookOpen,
  CalendarDays,
  Clock3,
  Code2,
  Cpu,
  HelpCircle,
  Instagram,
  MessageCircle,
  Phone,
  Send,
  Share2,
  Sparkles,
  Tag,
  Wrench,
} from 'lucide-react';
import ArticleBody from '@/components/articles/ArticleBody/ArticleBody';
import ArticleCard from '@/components/articles/ArticleCard/ArticleCard';
import RubikaLink from '@/components/common/RubikaLink/RubikaLink';
import JsonLd from '@/components/seo/JsonLd';
import { getService } from '@/data/services';
import { getSiteInfo } from '@/lib/server/siteInfo';
import { getPublicArticle, getRelatedArticles } from '@/lib/server/catalog';
import { absoluteUrl, buildBreadcrumbSchema, buildGraph } from '@/lib/seo';
import {
  ARTICLE_CATEGORY_LABELS,
  formatArticleDate,
  getArticleToc,
  getReadingMinutes,
} from '@/utils/articleContent';
import { buildWhatsAppLink, serviceInquiryMessage } from '@/utils/whatsapp';
import styles from './article.module.css';

export const dynamic = 'force-dynamic';

const categoryIcons = { hardware: Cpu, software: Code2 };

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = getPublicArticle(slug);
  if (!article) return { title: 'مقاله پیدا نشد' };

  return {
    title: `${article.title} | مقالات موبایل افسرپور`,
    description: article.excerpt,
    keywords: [
      article.title,
      ...(article.tags || []),
      'مقالات موبایل',
      'موبایل افسرپور',
      'تعمیرات موبایل دهدشت',
    ],
    alternates: { canonical: `/articles/${article.slug}` },
    openGraph: {
      type: 'article',
      title: article.title,
      description: article.excerpt,
      url: `/articles/${article.slug}`,
      ...(article.cover?.url ? { images: [article.cover.url] } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.excerpt,
    },
  };
}

export default async function ArticleDetailPage({ params }) {
  const { slug } = await params;
  const article = getPublicArticle(slug);
  if (!article) notFound();
  const info = getSiteInfo();

  const category = article.category === 'software' ? 'software' : 'hardware';
  const categoryLabel = ARTICLE_CATEGORY_LABELS[category];
  const CategoryIcon = categoryIcons[category] || BookOpen;
  const service = article.serviceSlug ? getService(article.serviceSlug) : null;
  const related = getRelatedArticles(article, 3);
  const toc = getArticleToc(article.content);
  const minutes = getReadingMinutes(article.content);
  const date = formatArticleDate(article.createdAt);
  const cover = article.cover?.url || '';
  const articleUrl = absoluteUrl(`/articles/${article.slug}`);
  const inquiry = serviceInquiryMessage(service?.title || article.title);
  const shareText = `${article.title}\n${articleUrl}`;
  const whatsappShare = `https://wa.me/?text=${encodeURIComponent(shareText)}`;

  const graph = buildGraph([
    buildBreadcrumbSchema([
      { name: 'خانه', path: '/' },
      { name: 'مقالات آموزشی', path: '/articles' },
      { name: article.title, path: `/articles/${article.slug}` },
    ]),
    {
      '@type': 'Article',
      '@id': `${articleUrl}#article`,
      headline: article.title,
      description: article.excerpt,
      url: articleUrl,
      inLanguage: 'fa-IR',
      articleSection: categoryLabel,
      keywords: (article.tags || []).join('، '),
      datePublished: article.createdAt,
      dateModified: article.updatedAt || article.createdAt,
      author: { '@type': 'Person', name: info.owner, url: info.url },
      publisher: { '@id': `${info.url}/#store` },
      mainEntityOfPage: { '@type': 'WebPage', '@id': articleUrl },
      ...(cover ? { image: [absoluteUrl(cover)] } : {}),
    },
  ]);

  return (
    <>
      <JsonLd data={graph} />

      <article>
        {/* --- Hero --- */}
        <header className={styles.hero}>
          <div className={styles.heroBackdrop} aria-hidden="true">
            <span className={styles.heroGlow} />
            <span className={styles.heroGlow2} />
          </div>

          <div className={`container ${styles.heroInner}`}>
            <nav className={styles.breadcrumb} aria-label="مسیر صفحه">
              <Link href="/">خانه</Link>
              <ArrowLeft size={13} strokeWidth={1.8} aria-hidden="true" />
              <Link href="/articles">مقالات آموزشی</Link>
              <ArrowLeft size={13} strokeWidth={1.8} aria-hidden="true" />
              <span aria-current="page">{article.title}</span>
            </nav>

            <span className={styles.categoryBadge} data-category={category}>
              <CategoryIcon size={14} strokeWidth={2} aria-hidden="true" />
              مقاله {categoryLabel}
            </span>

            <h1 className={styles.title}>{article.title}</h1>
            <p className={styles.excerpt}>{article.excerpt}</p>

            <div className={styles.metaRow}>
              <span className={styles.metaItem}>
                <span className={styles.authorMark} aria-hidden="true">
                  ا
                </span>
                <span>
                  <strong>{info.owner}</strong>
                  <small>موبایل افسرپور</small>
                </span>
              </span>
              {date ? (
                <span className={styles.metaItem}>
                  <CalendarDays size={15} strokeWidth={1.9} aria-hidden="true" />
                  {date}
                </span>
              ) : null}
              <span className={styles.metaItem}>
                <Clock3 size={15} strokeWidth={1.9} aria-hidden="true" />
                {minutes.toLocaleString('fa-IR')} دقیقه مطالعه
              </span>
            </div>
          </div>
        </header>

        {cover ? (
          <div className="container">
            <div className={styles.cover}>
              <Image
                src={cover}
                alt={article.title}
                fill
                priority
                sizes="(max-width: 1200px) 94vw, 1100px"
                className={styles.coverImage}
              />
            </div>
          </div>
        ) : null}

        {/* --- Body --- */}
        <div className={`container ${styles.layout}`}>
          <aside className={styles.sidebar}>
            {toc.length > 1 ? (
              <nav className={styles.toc} aria-label="فهرست مطالب مقاله">
                <span className={styles.tocTitle}>
                  <BookOpen size={15} strokeWidth={1.9} aria-hidden="true" />
                  در این مقاله می‌خوانید
                </span>
                <ol className={styles.tocList}>
                  {toc.map((item, index) => (
                    <li key={item.id}>
                      <a href={`#${item.id}`} className={styles.tocLink}>
                        <span className={styles.tocNum}>
                          {(index + 1).toLocaleString('fa-IR')}
                        </span>
                        {item.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            ) : null}

            {service ? (
              <div className={styles.serviceCard}>
                <span className={styles.serviceEyebrow}>
                  <Wrench size={13} strokeWidth={2} aria-hidden="true" />
                  خدمت مرتبط
                </span>
                <strong className={styles.serviceTitle}>{service.title}</strong>
                <p className={styles.serviceText}>{service.summary}</p>
                <Link href={`/services/${service.slug}`} className={styles.serviceLink}>
                  مشاهده جزئیات خدمت
                  <ArrowLeft size={15} strokeWidth={2} aria-hidden="true" />
                </Link>
              </div>
            ) : null}

            <div className={styles.sideHelp}>
              <HelpCircle size={17} strokeWidth={1.9} aria-hidden="true" />
              <div>
                <strong>سؤالی درباره مشکل گوشی‌تان دارید؟</strong>
                <p>مشکل را در واتس‌اپ یا روبیکا برای ما بنویسید.</p>
              </div>
            </div>
          </aside>

          <div className={styles.contentCol}>
            <ArticleBody content={article.content} />

            {article.tags?.length > 0 ? (
              <div className={styles.tags}>
                <span className={styles.tagsLabel}>
                  <Tag size={15} strokeWidth={1.9} aria-hidden="true" />
                  برچسب‌ها
                </span>
                <div className={styles.tagList}>
                  {article.tags.map((tag) => (
                    <Link
                      key={tag}
                      href={`/articles?q=${encodeURIComponent(tag)}`}
                      className={styles.tag}
                    >
                      {tag}
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}

            <div className={styles.shareBox}>
              <span className={styles.shareTitle}>
                <Share2 size={16} strokeWidth={1.9} aria-hidden="true" />
                این مقاله برای دوستانتان مفید است؟
              </span>
              <div className={styles.shareActions}>
                <a
                  href={whatsappShare}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.shareButton}
                >
                  <MessageCircle size={16} strokeWidth={1.9} aria-hidden="true" />
                  اشتراک در واتس‌اپ
                </a>
                <RubikaLink message={shareText} className={styles.shareButton}>
                  <Send size={15} strokeWidth={1.9} aria-hidden="true" />
                  ارسال در روبیکا
                </RubikaLink>
                <a
                  href={info.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.shareButton}
                >
                  <Instagram size={15} strokeWidth={1.9} aria-hidden="true" />
                  اینستاگرام ما
                </a>
              </div>
            </div>

            <div className={styles.helpPanel}>
              <span className={styles.helpGlow} aria-hidden="true" />
              <div className={styles.helpCopy}>
                <span className={styles.helpEyebrow}>AFSARPOUR SUPPORT</span>
                <h2 className={styles.helpTitle}>
                  {service ? `نیاز به ${service.title} دارید؟` : 'برای دستگاه خود راهنمایی می‌خواهید؟'}
                </h2>
                <p className={styles.helpText}>
                  مدل گوشی و مشکل آن را برای ما بنویسید تا راهنمایی اولیه بگیرید. بررسی دستگاه
                  در فروشگاه موبایل افسرپور، دهدشت انجام می‌شود.
                </p>
              </div>
              <div className={styles.helpActions}>
                <a
                  href={buildWhatsAppLink(inquiry, info.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.helpPrimary}
                >
                  <MessageCircle size={17} strokeWidth={1.9} aria-hidden="true" />
                  پرسش در واتس‌اپ
                </a>
                <RubikaLink message={inquiry} className={styles.helpSecondary}>
                  <Send size={15} strokeWidth={1.9} aria-hidden="true" />
                  پیام در روبیکا
                </RubikaLink>
                <a href={`tel:${info.phone}`} className={styles.helpSecondary}>
                  <Phone size={15} strokeWidth={1.9} aria-hidden="true" />
                  <span dir="ltr">{info.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* --- Related articles --- */}
      {related.length > 0 ? (
        <section className={styles.related} aria-labelledby="related-title">
          <div className="container">
            <div className={styles.relatedHead}>
              <div>
                <span className={styles.relatedEyebrow}>
                  <Sparkles size={13} strokeWidth={2} aria-hidden="true" />
                  READ NEXT
                </span>
                <h2 id="related-title" className={styles.relatedTitle}>
                  مقالات پیشنهادی
                </h2>
              </div>
              <Link
                href={`/articles?category=${category}`}
                className={styles.relatedLink}
              >
                همه مقالات {categoryLabel}
                <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
              </Link>
            </div>

            <div className={styles.relatedGrid}>
              {related.map((item) => (
                <ArticleCard key={item.slug} article={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
