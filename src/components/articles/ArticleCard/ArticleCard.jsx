import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, BookOpen, Clock3, Cpu, Code2 } from 'lucide-react';
import {
  ARTICLE_CATEGORY_LABELS,
  formatArticleDate,
  getReadingMinutes,
} from '@/utils/articleContent';
import styles from './ArticleCard.module.css';

const categoryIcons = {
  hardware: Cpu,
  software: Code2,
};

export default function ArticleCard({ article }) {
  if (!article) return null;
  const category = article.category === 'software' ? 'software' : 'hardware';
  const Icon = categoryIcons[category] || BookOpen;
  const categoryLabel = ARTICLE_CATEGORY_LABELS[category];
  const minutes = getReadingMinutes(article.content);
  const date = formatArticleDate(article.createdAt);
  const cover = article.cover?.url || '';

  return (
    <article className={styles.card} data-category={category}>
      <Link
        href={`/articles/${article.slug}`}
        className={styles.media}
        aria-label={`مطالعه مقاله ${article.title}`}
      >
        {cover ? (
          <Image
            src={cover}
            alt={article.title}
            fill
            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw"
            className={styles.image}
          />
        ) : (
          <span className={styles.art} aria-hidden="true">
            <span className={styles.artGlow} />
            <span className={styles.artIcon}>
              <Icon size={40} strokeWidth={1.3} />
            </span>
            <span className={styles.artLabel}>AFSARPOUR JOURNAL</span>
          </span>
        )}
        <span className={styles.category} data-category={category}>
          <Icon size={13} strokeWidth={2} aria-hidden="true" />
          {categoryLabel}
        </span>
      </Link>

      <div className={styles.body}>
        <div className={styles.meta}>
          <span className={styles.metaItem}>
            <Clock3 size={13} strokeWidth={1.9} aria-hidden="true" />
            {minutes.toLocaleString('fa-IR')} دقیقه مطالعه
          </span>
          {date ? <span className={styles.metaDot} aria-hidden="true" /> : null}
          {date ? <span className={styles.metaItem}>{date}</span> : null}
        </div>

        <h3 className={styles.title}>
          <Link href={`/articles/${article.slug}`}>{article.title}</Link>
        </h3>

        <p className={styles.excerpt}>{article.excerpt}</p>

        <Link href={`/articles/${article.slug}`} className={styles.more}>
          مطالعه مقاله
          <ArrowLeft size={15} strokeWidth={1.9} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
