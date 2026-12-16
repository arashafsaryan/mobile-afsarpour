'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Loader2 } from 'lucide-react';
import AdminAlert from '@/components/admin/ui/AdminAlert/AdminAlert';
import ProductForm from '@/components/admin/products/ProductForm/ProductForm';
import { useAdminProducts } from '@/hooks/admin/useAdminProducts';
import pageStyles from '../../adminPage.module.css';

export default function AdminNewProductPage() {
  const router = useRouter();
  const { products, loading, error, addProduct, showFlash } = useAdminProducts();

  const handleCreate = async (payload) => {
    const created = await addProduct(payload);
    showFlash(`محصول «${created.name}» با موفقیت ایجاد شد.`);
    router.push('/admin/products');
  };

  return (
    <div className={pageStyles.page}>
      <div className={pageStyles.pageHeading}>
        <Link href="/admin/products" className={pageStyles.backLink}>
          <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
          بازگشت به محصولات
        </Link>
        <h1 className={pageStyles.title}>افزودن محصول جدید</h1>
        <p className={pageStyles.lead}>
          اطلاعات محصول را کامل کنید، یک تا سه تصویر واقعی انتخاب کنید و نتیجه را همان لحظه در
          پیش‌نمایش فروشگاه ببینید.
        </p>
      </div>

      {error ? <AdminAlert tone="danger">{error}</AdminAlert> : null}

      {loading ? (
        <div className={pageStyles.loadingCard} role="status">
          <Loader2 size={18} className={pageStyles.spin} aria-hidden="true" />
          در حال آماده‌سازی فرم…
        </div>
      ) : (
        <ProductForm
          mode="create"
          products={products}
          onSubmit={handleCreate}
          cancelHref="/admin/products"
        />
      )}
    </div>
  );
}
