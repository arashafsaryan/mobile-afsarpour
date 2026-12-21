'use client';

import { ArrowLeft, PackagePlus, Sparkles } from 'lucide-react';
import AdminLoginForm from '@/components/admin/auth/AdminLoginForm/AdminLoginForm';
import { useAdminAuth } from '@/components/admin/auth/AdminAuthProvider/AdminAuthProvider';
import CategoryOverview from '@/components/admin/dashboard/CategoryOverview/CategoryOverview';
import InventorySummary from '@/components/admin/dashboard/InventorySummary/InventorySummary';
import StatsOverview from '@/components/admin/dashboard/StatsOverview/StatsOverview';
import AdminAlert from '@/components/admin/ui/AdminAlert/AdminAlert';
import AdminButton from '@/components/admin/ui/AdminButton/AdminButton';
import { useAdminCategories } from '@/hooks/admin/useAdminCategories';
import { useAdminProducts } from '@/hooks/admin/useAdminProducts';
import pageStyles from './adminPage.module.css';

function DashboardOverview() {
  const { products, loading, error } = useAdminProducts();
  const { categories } = useAdminCategories();

  return (
    <div className={pageStyles.page}>
      <div className={pageStyles.pageHeader}>
        <div className={pageStyles.pageHeading}>
          <span className={pageStyles.eyebrow}>
            <Sparkles size={13} strokeWidth={2} aria-hidden="true" />
            نمای کلی
          </span>
          <h1 className={pageStyles.title}>سلام، آقای افسرپور</h1>
          <p className={pageStyles.lead}>
            وضعیت محصولات فروشگاه را در یک نگاه ببینید و کارهای مهم کاتالوگ را سریع انجام دهید.
          </p>
        </div>

        <div className={pageStyles.headerActions}>
          <AdminButton
            href="/admin/products"
            variant="secondary"
            icon={<ArrowLeft size={16} strokeWidth={1.9} aria-hidden="true" />}
          >
            مدیریت محصولات
          </AdminButton>
          <AdminButton
            href="/admin/products/new"
            icon={<PackagePlus size={16} strokeWidth={1.9} aria-hidden="true" />}
          >
            افزودن محصول
          </AdminButton>
        </div>
      </div>

      {error ? <AdminAlert tone="danger">{error}</AdminAlert> : null}

      {loading ? (
        <div className={pageStyles.skeletonGrid} role="status" aria-label="در حال بارگذاری آمار">
          {Array.from({ length: 5 }, (_, index) => (
            <div key={index} className={pageStyles.skeletonCard} />
          ))}
        </div>
      ) : (
        <>
          <StatsOverview products={products} />
          <div className={pageStyles.dashboardGrid}>
            <CategoryOverview products={products} categories={categories} />
            <InventorySummary products={products} />
          </div>
        </>
      )}
    </div>
  );
}

export default function AdminHomePage() {
  const { status } = useAdminAuth();

  if (status === 'loading') return null;
  if (status !== 'authed') return <AdminLoginForm />;

  return <DashboardOverview />;
}
