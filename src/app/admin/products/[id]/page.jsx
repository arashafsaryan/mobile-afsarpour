'use client';

import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { ArrowRight, ExternalLink, Loader2, PackageX } from 'lucide-react';
import AdminAlert from '@/components/admin/ui/AdminAlert/AdminAlert';
import AdminButton from '@/components/admin/ui/AdminButton/AdminButton';
import AdminCard from '@/components/admin/ui/AdminCard/AdminCard';
import AdminEmptyState from '@/components/admin/ui/AdminEmptyState/AdminEmptyState';
import ProductForm from '@/components/admin/products/ProductForm/ProductForm';
import ProductStatus from '@/components/admin/products/ProductStatus/ProductStatus';
import { useAdminProducts } from '@/hooks/admin/useAdminProducts';
import pageStyles from '../../adminPage.module.css';

export default function AdminEditProductPage() {
  const params = useParams();
  const router = useRouter();
  const { products, loading, error, updateProduct, showFlash } = useAdminProducts();

  const productId = Array.isArray(params?.id) ? params.id[0] : params?.id;
  const product = products.find((item) => item.id === productId) || null;

  const handleUpdate = async (payload) => {
    const updated = await updateProduct(product.id, payload);
    showFlash(`تغییرات «${updated.name}» با موفقیت ذخیره شد.`);
    router.push('/admin/products');
  };

  if (loading) {
    return (
      <div className={pageStyles.page}>
        <div className={pageStyles.loadingCard} role="status">
          <Loader2 size={18} className={pageStyles.spin} aria-hidden="true" />
          در حال بارگذاری اطلاعات محصول…
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={pageStyles.page}>
        <AdminAlert tone="danger">{error}</AdminAlert>
        <div>
          <AdminButton href="/admin/products" variant="secondary">
            بازگشت به محصولات
          </AdminButton>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className={pageStyles.page}>
        <div className={pageStyles.pageHeading}>
          <Link href="/admin/products" className={pageStyles.backLink}>
            <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
            بازگشت به محصولات
          </Link>
          <h1 className={pageStyles.title}>محصول پیدا نشد</h1>
        </div>
        <AdminCard padding="none">
          <AdminEmptyState
            icon={<PackageX size={26} strokeWidth={1.6} />}
            title="این محصول در کاتالوگ وجود ندارد"
            description="ممکن است حذف شده باشد یا نشانی صفحه درست نباشد. از فهرست محصولات، محصول مورد نظر را انتخاب کنید."
            action={
              <AdminButton href="/admin/products" variant="secondary">
                مشاهده فهرست محصولات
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
        <Link href="/admin/products" className={pageStyles.backLink}>
          <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
          بازگشت به محصولات
        </Link>

        <div className={pageStyles.titleRow}>
          <h1 className={pageStyles.title}>ویرایش «{product.name}»</h1>
          <ProductStatus product={product} showImageWarning />
        </div>

        <p className={pageStyles.lead}>
          اطلاعات، قیمت، مشخصات و تصاویر محصول را به‌روزرسانی کنید. اسلاگ فعلی حفظ می‌شود مگر
          اینکه خودتان آن را تغییر دهید.
        </p>
      </div>

      <div className={pageStyles.headerActions}>
        <AdminButton
          href={`/products/${product.slug}`}
          target="_blank"
          rel="noreferrer"
          variant="secondary"
          size="sm"
          icon={<ExternalLink size={15} strokeWidth={1.9} aria-hidden="true" />}
        >
          مشاهده صفحه فعلی در فروشگاه
        </AdminButton>
      </div>

      <ProductForm
        key={product.id}
        mode="edit"
        initialProduct={product}
        products={products}
        onSubmit={handleUpdate}
        cancelHref="/admin/products"
      />
    </div>
  );
}
