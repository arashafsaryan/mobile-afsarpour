import Link from 'next/link';
import { ArrowLeft, BookOpen } from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading/SectionHeading';
import Reveal from '@/components/common/Reveal/Reveal';
import ArticleCard from '@/components/articles/ArticleCard/ArticleCard';
import styles from './HomeArticles.module.css';

/** Selected educational articles on the home page, linking to the full articles page. */
export default function HomeArticles({ articles = [] }) {
  const list = Array.isArray(articles) ? articles.slice(0, 3) : [];
  if (list.length === 0) return null;

  return (
    <section
      id="articles"
      className={styles.section}
      aria-labelledby="home-articles-heading"
    >
      <div className="container">
        <div id="home-articles-heading">
          <SectionHeading
            eyebrow="AFSARPOUR JOURNAL"
            title="مقالات آموزشی"
            description="راهنماهای کوتاه و کاربردی درباره مشکلات رایج گوشی؛ از آب‌خوردگی و شارژ نشدن تا فلش، اپل آیدی و رفع کندی."
            action={
              <Link href="/articles" className={styles.viewAll}>
                <span className={styles.viewAllText}>
                  <BookOpen size={15} strokeWidth={1.9} aria-hidden="true" />
                  همه مقالات
                </span>
                <span className={styles.arrowWrap} aria-hidden="true">
                  <ArrowLeft size={16} strokeWidth={2} className={styles.arrowIcon} />
                </span>
              </Link>
            }
          />
        </div>

        <div className={styles.grid}>
          {list.map((article, index) => (
            <Reveal key={article.slug} delay={index * 0.06} className={styles.cardWrap}>
              <ArticleCard article={article} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
