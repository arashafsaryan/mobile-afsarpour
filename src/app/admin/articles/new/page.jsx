'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, BookOpen } from 'lucide-react';
import ArticleForm from '@/components/admin/articles/ArticleForm/ArticleForm';
import { articleService } from '@/services/admin/articleService';
import pageStyles from '../../adminPage.module.css';

export default function AdminNewArticlePage() {
  const router = useRouter();

  const handleCreate = async (payload) => {
    await articleService.createArticle(payload);
    router.push('/admin/articles');
  };

  return (
    <div className={pageStyles.page}>
      <div className={pageStyles.pageHeading}>
        <Link href="/admin/articles" className={pageStyles.backLink}>
          <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
          بازگشت به مقالات
        </Link>
        <span className={pageStyles.eyebrow}>
          <BookOpen size={13} strokeWidth={2} aria-hidden="true" />
          محتوای جدید
        </span>
        <h1 className={pageStyles.title}>افزودن مقاله جدید</h1>
        <p className={pageStyles.lead}>
          مقاله را بنویسید، دسته و خدمت مرتبط را انتخاب کنید و پیش از انتشار، پیش‌نمایش آن را
          ببینید. نیازی به دانش فنی نیست؛ فقط متن خود را بنویسید.
        </p>
      </div>

      <ArticleForm mode="create" onSubmit={handleCreate} cancelHref="/admin/articles" />
    </div>
  );
}
