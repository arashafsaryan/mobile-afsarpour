'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  Code2,
  Cpu,
  ExternalLink,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Trash2,
} from 'lucide-react';
import AdminAlert from '@/components/admin/ui/AdminAlert/AdminAlert';
import AdminBadge from '@/components/admin/ui/AdminBadge/AdminBadge';
import AdminButton from '@/components/admin/ui/AdminButton/AdminButton';
import AdminCard from '@/components/admin/ui/AdminCard/AdminCard';
import AdminConfirmDialog from '@/components/admin/ui/AdminConfirmDialog/AdminConfirmDialog';
import AdminEmptyState from '@/components/admin/ui/AdminEmptyState/AdminEmptyState';
import { getService } from '@/data/services';
import { articleService } from '@/services/admin/articleService';
import { ARTICLE_CATEGORY_LABELS, formatArticleDate } from '@/utils/articleContent';
import { normalizeText, toPersianDigits } from '@/utils/format';
import pageStyles from '../adminPage.module.css';
import styles from './articles.module.css';

const categoryTabs = [
  { value: 'all', label: 'همه' },
  { value: 'hardware', label: 'سخت‌افزار' },
  { value: 'software', label: 'نرم‌افزار' },
];

export default function AdminArticlesPage() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [flash, setFlash] = useState(null);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [pendingDelete, setPendingDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let active = true;
    articleService
      .listArticles()
      .then((list) => {
        if (!active) return;
        setArticles(list);
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setError('بارگذاری مقالات ممکن نشد. صفحه را دوباره بارگذاری کنید.');
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!flash) return undefined;
    const timer = window.setTimeout(() => setFlash(null), 6500);
    return () => window.clearTimeout(timer);
  }, [flash]);

  const filtered = useMemo(() => {
    const normalizedQuery = normalizeText(query);
    return articles.filter((article) => {
      if (category !== 'all' && article.category !== category) return false;
      if (!normalizedQuery) return true;
      return normalizeText(
        [article.title, article.slug, article.excerpt, ...(article.tags || [])].join(' '),
      ).includes(normalizedQuery);
    });
  }, [articles, category, query]);

  const handleDeleteConfirm = async () => {
    if (!pendingDelete || deleting) return;
    setDeleting(true);
    try {
      const title = pendingDelete.title;
      await articleService.deleteArticle(pendingDelete.id);
      setArticles((current) => current.filter((article) => article.id !== pendingDelete.id));
      setPendingDelete(null);
      setFlash({ type: 'success', message: `مقاله «${title}» حذف شد.` });
    } catch (deleteError) {
      setFlash({
        type: 'danger',
        message: deleteError?.message || 'حذف مقاله ممکن نشد. دوباره تلاش کنید.',
      });
    } finally {
      setDeleting(false);
    }
  };

  const hasFilter = Boolean(query.trim()) || category !== 'all';

  return (
    <div className={pageStyles.page}>
      <div className={pageStyles.pageHeader}>
        <div className={pageStyles.pageHeading}>
          <span className={pageStyles.eyebrow}>
            <BookOpen size={13} strokeWidth={2} aria-hidden="true" />
            مدیریت محتوا
          </span>
          <h1 className={pageStyles.title}>مقالات آموزشی</h1>
          <p className={pageStyles.lead}>
            مقاله‌های سخت‌افزاری و نرم‌افزاری را بنویسید و منتشر کنید. مقاله جدید بلافاصله در
            صفحه مقالات، جستجوی سایت و بخش مربوط به خدمات نمایش داده می‌شود.
          </p>
        </div>

        <div className={pageStyles.headerActions}>
          <AdminButton
            href="/articles"
            target="_blank"
            rel="noreferrer"
            variant="secondary"
            icon={<ExternalLink size={15} strokeWidth={1.9} aria-hidden="true" />}
          >
            مشاهده صفحه مقالات
          </AdminButton>
          <AdminButton
            href="/admin/articles/new"
            icon={<Plus size={16} strokeWidth={2} aria-hidden="true" />}
          >
            افزودن مقاله
          </AdminButton>
        </div>
      </div>

      {flash ? (
        <AdminAlert tone={flash.type || 'success'} onDismiss={() => setFlash(null)}>
          {flash.message}
        </AdminAlert>
      ) : null}

      {error ? <AdminAlert tone="danger">{error}</AdminAlert> : null}

      <AdminCard className={styles.toolbar} padding="sm">
        <div className={styles.searchBox}>
          <Search size={16} strokeWidth={1.9} className={styles.searchIcon} aria-hidden="true" />
          <input
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className={styles.searchInput}
            placeholder="جستجو در عنوان، خلاصه یا برچسب مقاله…"
            aria-label="جستجو در مقالات"
          />
        </div>

        <div className={styles.tabs} role="tablist" aria-label="فیلتر دسته مقاله">
          {categoryTabs.map((tab) => (
            <button
              key={tab.value}
              type="button"
              role="tab"
              aria-selected={category === tab.value}
              className={styles.tab}
              data-active={category === tab.value}
              onClick={() => setCategory(tab.value)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <span className={styles.count}>
          {loading ? 'در حال بارگذاری…' : `${toPersianDigits(filtered.length)} مقاله`}
        </span>
      </AdminCard>

      {loading ? (
        <div className={pageStyles.loadingCard} role="status">
          در حال بارگذاری مقالات…
        </div>
      ) : articles.length === 0 ? (
        <AdminCard padding="none">
          <AdminEmptyState
            icon={<BookOpen size={26} strokeWidth={1.6} />}
            title="هنوز مقاله‌ای ثبت نشده است"
            description="اولین مقاله آموزشی را بنویسید تا در سایت و جستجو نمایش داده شود."
            action={
              <AdminButton href="/admin/articles/new" icon={<Plus size={16} />}>
                افزودن مقاله
              </AdminButton>
            }
          />
        </AdminCard>
      ) : filtered.length === 0 ? (
        <AdminCard padding="none">
          <AdminEmptyState
            icon={<Search size={24} strokeWidth={1.6} />}
            title="مقاله‌ای با این جستجو پیدا نشد"
            description="عبارت دیگری را امتحان کنید یا فیلتر دسته را تغییر دهید."
            action={
              <AdminButton
                variant="secondary"
                size="sm"
                onClick={() => {
                  setQuery('');
                  setCategory('all');
                }}
                icon={<RotateCcw size={15} strokeWidth={1.9} />}
              >
                پاک کردن فیلترها
              </AdminButton>
            }
          />
        </AdminCard>
      ) : (
        <ul className={styles.list}>
          {filtered.map((article) => {
            const isSoftware = article.category === 'software';
            const CategoryIcon = isSoftware ? Code2 : Cpu;
            const service = article.serviceSlug ? getService(article.serviceSlug) : null;
            return (
              <li key={article.id} className={styles.item}>
                <div className={styles.itemMain}>
                  <span className={styles.itemArt} data-category={article.category} aria-hidden="true">
                    {article.cover?.url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={article.cover.url} alt="" className={styles.itemCover} />
                    ) : (
                      <CategoryIcon size={22} strokeWidth={1.7} />
                    )}
                  </span>

                  <div className={styles.itemText}>
                    <div className={styles.itemTitleRow}>
                      <h2 className={styles.itemTitle}>{article.title}</h2>
                      <AdminBadge tone={article.published ? 'success' : 'warning'} size="sm" dot>
                        {article.published ? 'منتشرشده' : 'پیش‌نویس'}
                      </AdminBadge>
                    </div>
                    <p className={styles.itemExcerpt}>{article.excerpt}</p>
                    <div className={styles.itemMeta}>
                      <AdminBadge
                        tone={isSoftware ? 'info' : 'accent'}
                        size="sm"
                        icon={<CategoryIcon size={12} strokeWidth={2} />}
                      >
                        {ARTICLE_CATEGORY_LABELS[article.category]}
                      </AdminBadge>
                      {service ? (
                        <span className={styles.metaText}>خدمت: {service.title}</span>
                      ) : null}
                      {article.createdAt ? (
                        <span className={styles.metaText}>
                          {formatArticleDate(article.createdAt)}
                        </span>
                      ) : null}
                      <span className={styles.slug} dir="ltr">
                        /articles/{article.slug}
                      </span>
                    </div>
                  </div>
                </div>

                <div className={styles.itemActions}>
                  {article.published ? (
                    <Link
                      href={`/articles/${article.slug}`}
                      target="_blank"
                      rel="noreferrer"
                      className={styles.iconLink}
                      title="مشاهده در سایت"
                      aria-label={`مشاهده مقاله ${article.title} در سایت`}
                    >
                      <ExternalLink size={16} strokeWidth={1.9} aria-hidden="true" />
                    </Link>
                  ) : null}
                  <AdminButton
                    href={`/admin/articles/${article.id}`}
                    variant="secondary"
                    size="sm"
                    icon={<Pencil size={14} strokeWidth={1.9} aria-hidden="true" />}
                  >
                    ویرایش
                  </AdminButton>
                  <button
                    type="button"
                    className={styles.deleteButton}
                    onClick={() => setPendingDelete(article)}
                    title="حذف مقاله"
                    aria-label={`حذف مقاله ${article.title}`}
                  >
                    <Trash2 size={16} strokeWidth={1.9} aria-hidden="true" />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {hasFilter && articles.length > 0 ? (
        <p className={styles.filterNote}>
          {toPersianDigits(filtered.length)} مقاله از {toPersianDigits(articles.length)} مقاله
          نمایش داده می‌شود.
        </p>
      ) : null}

      <AdminConfirmDialog
        open={Boolean(pendingDelete)}
        title="حذف مقاله"
        tone="danger"
        confirmLabel="حذف مقاله"
        cancelLabel="انصراف"
        loading={deleting}
        onConfirm={handleDeleteConfirm}
        onClose={() => {
          if (!deleting) setPendingDelete(null);
        }}
      >
        {pendingDelete ? (
          <>
            <p>
              مقاله <strong>«{pendingDelete.title}»</strong> برای همیشه حذف می‌شود و این کار قابل
              بازگشت نیست.
            </p>
            <p className={pageStyles.confirmNote}>
              اگر فقط نمی‌خواهید مقاله در سایت دیده شود، به‌جای حذف آن را ویرایش کنید و وضعیت
              انتشار را خاموش بگذارید.
            </p>
          </>
        ) : null}
      </AdminConfirmDialog>
    </div>
  );
}
