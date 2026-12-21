'use client';

import { useEffect, useState } from 'react';
import { PackagePlus, Pencil, RotateCcw } from 'lucide-react';
import AdminAlert from '@/components/admin/ui/AdminAlert/AdminAlert';
import AdminButton from '@/components/admin/ui/AdminButton/AdminButton';
import AdminConfirmDialog from '@/components/admin/ui/AdminConfirmDialog/AdminConfirmDialog';
import AdminModal from '@/components/admin/ui/AdminModal/AdminModal';
import AdminPagination from '@/components/admin/ui/AdminPagination/AdminPagination';
import ProductDetails from '@/components/admin/products/ProductDetails/ProductDetails';
import ProductFilters from '@/components/admin/products/ProductFilters/ProductFilters';
import ProductTable from '@/components/admin/products/ProductTable/ProductTable';
import { brands } from '@/data/brands';
import { useAdminCategories } from '@/hooks/admin/useAdminCategories';
import { useAdminProducts } from '@/hooks/admin/useAdminProducts';
import { useProductFilters } from '@/hooks/admin/useProductFilters';
import { isHomepagePinned } from '@/utils/admin/productHelpers';
import pageStyles from '../adminPage.module.css';

export default function AdminProductsPage() {
  const {
    products,
    loading,
    error,
    flash,
    showFlash,
    clearFlash,
    archiveProduct,
    restoreProduct,
    deleteProduct,
  } = useAdminProducts();
  const { categories } = useAdminCategories();

  const {
    filters,
    updateFilter,
    resetFilters,
    setArchiveStatus,
    activeFilterCount,
    archiveStatus,
    page,
    setPage,
    total,
    totalPages,
    paginated,
  } = useProductFilters(products);

  const [detailsProduct, setDetailsProduct] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [busyId, setBusyId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const activeCount = products.filter((product) => !product.archived).length;
  const archivedCount = products.length - activeCount;

  useEffect(() => {
    if (!flash) return undefined;
    const timer = window.setTimeout(() => clearFlash(), 6500);
    return () => window.clearTimeout(timer);
  }, [flash, clearFlash]);

  const handleArchive = async (product) => {
    setBusyId(product.id);
    try {
      await archiveProduct(product.id);
      showFlash(`«${product.name}» بایگانی شد. از تب «بایگانی‌شده» می‌توانید آن را بازگردانید.`);
    } catch {
      showFlash('بایگانی محصول ممکن نشد. دوباره تلاش کنید.', 'danger');
    } finally {
      setBusyId(null);
    }
  };

  const handleRestore = async (product) => {
    setBusyId(product.id);
    try {
      await restoreProduct(product.id);
      showFlash(`«${product.name}» بازگردانده شد و به فهرست محصولات فعال برگشت.`);
    } catch {
      showFlash('بازگرداندن محصول ممکن نشد. دوباره تلاش کنید.', 'danger');
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!pendingDelete || deleting) return;
    if (isHomepagePinned(pendingDelete.slug)) {
      setPendingDelete(null);
      showFlash('این محصول در صفحه اصلی استفاده می‌شود و قابل حذف نیست.', 'warning');
      return;
    }

    setDeleting(true);
    try {
      const name = pendingDelete.name;
      await deleteProduct(pendingDelete.id);
      if (detailsProduct?.id === pendingDelete.id) setDetailsProduct(null);
      setPendingDelete(null);
      showFlash(`محصول «${name}» برای همیشه حذف شد.`);
    } catch {
      showFlash('حذف محصول ممکن نشد. دوباره تلاش کنید.', 'danger');
    } finally {
      setDeleting(false);
    }
  };

  const emptyAction =
    activeFilterCount > 0 ? (
      <AdminButton
        variant="secondary"
        size="sm"
        onClick={resetFilters}
        icon={<RotateCcw size={15} strokeWidth={1.9} aria-hidden="true" />}
      >
        پاک کردن فیلترها
      </AdminButton>
    ) : archiveStatus === 'active' ? (
      <AdminButton
        href="/admin/products/new"
        size="sm"
        icon={<PackagePlus size={15} strokeWidth={1.9} aria-hidden="true" />}
      >
        افزودن محصول
      </AdminButton>
    ) : null;

  return (
    <div className={pageStyles.page}>
      <div className={pageStyles.pageHeader}>
        <div className={pageStyles.pageHeading}>
          <span className={pageStyles.eyebrow}>مدیریت کاتالوگ</span>
          <h1 className={pageStyles.title}>محصولات فروشگاه</h1>
          <p className={pageStyles.lead}>
            محصولات را جستجو، فیلتر و ویرایش کنید. محصولات را می‌توانید بایگانی کنید تا از
            فروشگاه پنهان شوند، یا دوباره بازگردانید.
          </p>
        </div>

        <div className={pageStyles.headerActions}>
          <AdminButton
            href="/admin/products/new"
            icon={<PackagePlus size={16} strokeWidth={1.9} aria-hidden="true" />}
          >
            افزودن محصول
          </AdminButton>
        </div>
      </div>

      {flash ? (
        <AdminAlert tone={flash.type || 'success'} onDismiss={clearFlash}>
          {flash.message}
        </AdminAlert>
      ) : null}

      {error ? <AdminAlert tone="danger">{error}</AdminAlert> : null}

      <ProductFilters
        filters={filters}
        updateFilter={updateFilter}
        resetFilters={resetFilters}
        activeFilterCount={activeFilterCount}
        archiveStatus={archiveStatus}
        setArchiveStatus={setArchiveStatus}
        counts={{ active: activeCount, archived: archivedCount }}
        categories={categories}
        brands={brands}
      />

      <div>
        <ProductTable
          products={paginated}
          categories={categories}
          loading={loading}
          archiveStatus={archiveStatus}
          busyId={busyId}
          onView={setDetailsProduct}
          onArchive={handleArchive}
          onRestore={handleRestore}
          onDelete={setPendingDelete}
          emptyAction={emptyAction}
        />

        {!loading && total > 0 ? (
          <div className={`${pageStyles.paginationWrap} ${pageStyles.paginationSpacing}`}>
            <AdminPagination
              page={page}
              totalPages={totalPages}
              onPageChange={setPage}
              total={total}
            />
          </div>
        ) : null}
      </div>

      <AdminModal
        open={Boolean(detailsProduct)}
        onClose={() => setDetailsProduct(null)}
        title="جزئیات محصول"
        size="lg"
        footer={
          detailsProduct ? (
            <>
              <AdminButton variant="secondary" onClick={() => setDetailsProduct(null)}>
                بستن
              </AdminButton>
              <AdminButton
                href={`/admin/products/${detailsProduct.id}`}
                icon={<Pencil size={15} strokeWidth={1.9} aria-hidden="true" />}
              >
                ویرایش محصول
              </AdminButton>
            </>
          ) : null
        }
      >
        {detailsProduct ? (
          <ProductDetails product={detailsProduct} categories={categories} />
        ) : null}
      </AdminModal>

      <AdminConfirmDialog
        open={Boolean(pendingDelete)}
        title="حذف قطعی محصول"
        tone="danger"
        confirmLabel="حذف قطعی محصول"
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
              محصول <strong>«{pendingDelete.name}»</strong> برای همیشه از کاتالوگ حذف می‌شود و
              این کار قابل بازگشت نیست.
            </p>
            <p className={pageStyles.confirmNote}>
              اگر فقط می‌خواهید محصول در فروشگاه نمایش داده نشود، به‌جای حذف آن را بایگانی کنید.
            </p>
          </>
        ) : null}
      </AdminConfirmDialog>

    </div>
  );
}
