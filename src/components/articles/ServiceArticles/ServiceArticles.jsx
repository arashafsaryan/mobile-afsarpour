import Link from 'next/link';
import { ArrowLeft, BookOpen, Code2, Cpu } from 'lucide-react';
import Reveal from '@/components/common/Reveal/Reveal';
import ArticleCard from '@/components/articles/ArticleCard/ArticleCard';
import styles from './ServiceArticles.module.css';

const content = {
  hardware: {
    eyebrow: 'HARDWARE GUIDES',
    icon: Cpu,
    title: 'مقالات آموزشی سخت‌افزار',
    description:
      'راهنمای کاربردی درباره آب‌خوردگی، خاموش شدن، باتری و ضربه؛ بخوانید تا پیش از مراجعه بدانید چه خبر است.',
    moreLabel: 'محتوای بیشتر سخت‌افزار',
  },
  software: {
    eyebrow: 'SOFTWARE GUIDES',
    icon: Code2,
    title: 'مقالات آموزشی نرم‌افزار',
    description:
      'از فلش و رفع کندی تا اپل آیدی و پشتیبان‌گیری؛ مقاله‌های ساده و مفید برای مشکلات نرم‌افزاری گوشی.',
    moreLabel: 'محتوای بیشتر نرم‌افزار',
  },
};

/** Three article cards for one service category with a "more content" button. */
export default function ServiceArticles({ category = 'hardware', articles = [] }) {
  const config = content[category] || content.hardware;
  const Icon = config.icon;
  if (!articles || articles.length === 0) return null;

  return (
    <section
      id={`${category}-articles`}
      className={styles.section}
      aria-labelledby={`${category}-articles-title`}
    >
      <div className="container">
        <div className={styles.head}>
          <div className={styles.headText}>
            <span className={styles.eyebrow}>
              <Icon size={13} strokeWidth={2} aria-hidden="true" />
              {config.eyebrow}
            </span>
            <h2 id={`${category}-articles-title`} className={styles.title}>
              {config.title}
            </h2>
            <p className={styles.description}>{config.description}</p>
          </div>
          <span className={styles.badge}>
            <BookOpen size={15} strokeWidth={1.9} aria-hidden="true" />
            {articles.length.toLocaleString('fa-IR')} مقاله منتخب
          </span>
        </div>

        <div className={styles.grid}>
          {articles.map((article, index) => (
            <Reveal key={article.slug} delay={index * 0.06} className={styles.cardWrap}>
              <ArticleCard article={article} />
            </Reveal>
          ))}
        </div>

        <div className={styles.moreWrap}>
          <Link href={`/articles?category=${category}`} className={styles.moreButton}>
            <span>{config.moreLabel}</span>
            <ArrowLeft size={17} strokeWidth={2} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
