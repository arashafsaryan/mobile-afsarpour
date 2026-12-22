'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { ArrowRight, ExternalLink, FileX, Loader2 } from 'lucide-react';
import ArticleForm from '@/components/admin/articles/ArticleForm/ArticleForm';
import AdminAlert from '@/components/admin/ui/AdminAlert/AdminAlert';
import AdminButton from '@/components/admin/ui/AdminButton/AdminButton';
import AdminCard from '@/components/admin/ui/AdminCard/AdminCard';
import AdminEmptyState from '@/components/admin/ui/AdminEmptyState/AdminEmptyState';
import { articleService } from '@/services/admin/articleService';
import pageStyles from '../../adminPage.module.css';

export default function AdminEditArticlePage() {
  const params = useParams();
  const router = useRouter();
  const articleId = Array.isArray(params?.id) ? params.id[0] : params?.id;

  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    let active = true;
    if (!articleId) {
      setLoading(false);
      return undefined;
    }
    setLoading(true);
    articleService
      .getArticleById(articleId)
      .then((data) => {
        if (!active) return;
        setArticle(data);
        setLoading(false);
      })
      .catch((error) => {
        if (!active) return;
        setLoadError(error?.message || 'بارگذاری مقاله ممکن نشد.');
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [articleId]);

  const handleUpdate = async (payload) => {
    await articleService.updateArticle(article.id, payload);
    router.push('/admin/articles');
  };

  if (loading) {
    return (
      <div className={pageStyles.page}>
        <div className={pageStyles.loadingCard} role="status">
          <Loader2 size={18} className={pageStyles.spin} aria-hidden="true" />
          در حال بارگذاری اطلاعات مقاله…
        </div>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className={pageStyles.page}>
        <AdminAlert tone="danger">{loadError}</AdminAlert>
        <div>
          <AdminButton href="/admin/articles" variant="secondary">
            بازگشت به مقالات
          </AdminButton>
        </div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className={pageStyles.page}>
        <div className={pageStyles.pageHeading}>
          <Link href="/admin/articles" className={pageStyles.backLink}>
            <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
            بازگشت به مقالات
          </Link>
          <h1 className={pageStyles.title}>مقاله پیدا نشد</h1>
        </div>
        <AdminCard padding="none">
          <AdminEmptyState
            icon={<FileX size={26} strokeWidth={1.6} />}
            title="این مقاله در سایت وجود ندارد"
            description="ممکن است حذف شده باشد یا نشانی صفحه درست نباشد. از فهرست مقالات، مقاله مورد نظر را انتخاب کنید."
            action={
              <AdminButton href="/admin/articles" variant="secondary">
                مشاهده فهرست مقالات
              </AdminButton>
            }
          />
        </AdminCard>
      </div>
    );
  }

  return (
    <div className={pageStyles.page}>
      <div className={pageStyles.pageHeading}>
        <Link href="/admin/articles" className={pageStyles.backLink}>
          <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
          بازگشت به مقالات
        </Link>
        <h1 className={pageStyles.title}>ویرایش «{article.title}»</h1>
        <p className={pageStyles.lead}>
          متن، دسته، تصویر کاور و وضعیت انتشار مقاله را به‌روزرسانی کنید. تغییرات پس از ذخیره
          بلافاصله در سایت نمایش داده می‌شود.
        </p>
      </div>

      {article.published ? (
        <div className={pageStyles.headerActions}>
          <AdminButton
            href={`/articles/${article.slug}`}
            target="_blank"
            rel="noreferrer"
            variant="secondary"
            size="sm"
            icon={<ExternalLink size={15} strokeWidth={1.9} aria-hidden="true" />}
          >
            مشاهده صفحه مقاله در سایت
          </AdminButton>
        </div>
      ) : null}

      <ArticleForm
        key={article.id}
        mode="edit"
        initialArticle={article}
        onSubmit={handleUpdate}
        cancelHref="/admin/articles"
      />
    </div>
  );
}
