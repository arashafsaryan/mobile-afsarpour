'use client';

import { useEffect, useMemo, useState } from 'react';
import { BookOpen, Code2, Cpu, Layers, MessageCircle, Search, X } from 'lucide-react';
import ArticleCard from '@/components/articles/ArticleCard/ArticleCard';
import { normalizeText } from '@/utils/format';
import { useSite } from '@/components/common/SiteProvider/SiteProvider';
import { buildWhatsAppLink, serviceInquiryMessage } from '@/utils/whatsapp';
import styles from './ArticlesExplorer.module.css';

const tabs = [
  { value: 'all', label: 'همه مقالات', icon: Layers },
  { value: 'hardware', label: 'سخت‌افزار', icon: Cpu },
  { value: 'software', label: 'نرم‌افزار', icon: Code2 },
];

const matchesArticle = (article, normalizedQuery) => {
  if (!normalizedQuery) return true;
  const haystack = normalizeText(
    [article.title, article.excerpt, ...(article.tags || []), article.content].join(' '),
  );
  return haystack.includes(normalizedQuery);
};

/** Searchable, filterable article list. Lets visitors find the guide for their problem. */
export default function ArticlesExplorer({
  articles = [],
  initialCategory = 'all',
  initialQuery = '',
}) {
  const site = useSite();
  const [category, setCategory] = useState(
    ['hardware', 'software'].includes(initialCategory) ? initialCategory : 'all',
  );
  const [query, setQuery] = useState(initialQuery);

  // Tag links navigate to /articles?q=... on the same route, so sync from props.
  useEffect(() => {
    setQuery(initialQuery || '');
  }, [initialQuery]);

  useEffect(() => {
    if (['hardware', 'software', 'all'].includes(initialCategory)) {
      setCategory(initialCategory);
    }
  }, [initialCategory]);

  const counts = useMemo(() => {
    const base = { all: articles.length, hardware: 0, software: 0 };
    articles.forEach((article) => {
      if (article.category === 'software') base.software += 1;
      else base.hardware += 1;
    });
    return base;
  }, [articles]);

  const normalizedQuery = normalizeText(query);

  const filtered = useMemo(
    () =>
      articles.filter(
        (article) =>
          (category === 'all' || article.category === category) &&
          matchesArticle(article, normalizedQuery),
      ),
    [articles, category, normalizedQuery],
  );

  const selectCategory = (value) => {
    setCategory(value);
    if (typeof window !== 'undefined') {
      const url = value === 'all' ? '/articles' : `/articles?category=${value}`;
      window.history.replaceState(null, '', url);
    }
  };

  return (
    <div className={styles.wrap}>
      <div className={styles.toolbar}>
        <div className={styles.tabs} role="tablist" aria-label="دسته‌بندی مقالات">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = category === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={active}
                className={styles.tab}
                data-active={active}
                onClick={() => selectCategory(tab.value)}
              >
                <Icon size={15} strokeWidth={1.9} aria-hidden="true" />
                <span>{tab.label}</span>
                <span className={styles.tabCount}>
                  {counts[tab.value].toLocaleString('fa-IR')}
                </span>
              </button>
            );
          })}
        </div>

        <div className={styles.searchBox}>
          <Search size={17} strokeWidth={1.9} className={styles.searchIcon} aria-hidden="true" />
          <input
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className={styles.input}
            placeholder="جستجو در مقالات؛ مثلاً آب‌خوردگی"
            aria-label="جستجو در مقالات"
            autoComplete="off"
          />
          {query ? (
            <button
              type="button"
              className={styles.clear}
              onClick={() => setQuery('')}
              aria-label="پاک کردن جستجو"
            >
              <X size={15} strokeWidth={2.2} aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </div>

      <div className={styles.resultBar} aria-live="polite">
        <span className={styles.resultCount}>
          <BookOpen size={15} strokeWidth={1.9} aria-hidden="true" />
          {filtered.length > 0
            ? `${filtered.length.toLocaleString('fa-IR')} مقاله پیدا شد`
            : 'مقاله‌ای پیدا نشد'}
        </span>
        {query ? (
          <span className={styles.queryNote}>
            جستجو برای «<strong>{query.trim()}</strong>»
          </span>
        ) : null}
      </div>

      {filtered.length > 0 ? (
        <div className={styles.grid}>
          {filtered.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      ) : (
        <div className={styles.empty}>
          <span className={styles.emptyIcon} aria-hidden="true">
            <Search size={28} strokeWidth={1.5} />
          </span>
          <h3 className={styles.emptyTitle}>برای این جستجو مقاله‌ای پیدا نشد</h3>
          <p className={styles.emptyText}>
            عبارت دیگری را امتحان کنید یا مشکل دستگاه خود را برای ما بنویسید تا راهنمایی اولیه
            بگیرید. اگر مشکل شما تازه است، به‌زودی مقاله‌اش اضافه می‌شود.
          </p>
          <div className={styles.emptyActions}>
            <button
              type="button"
              className={styles.reset}
              onClick={() => {
                setQuery('');
                selectCategory('all');
              }}
            >
              نمایش همه مقالات
            </button>
            <a
              href={buildWhatsAppLink(serviceInquiryMessage(), site.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.whatsapp}
            >
              <MessageCircle size={16} strokeWidth={1.9} aria-hidden="true" />
              پرسش در واتس‌اپ
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
