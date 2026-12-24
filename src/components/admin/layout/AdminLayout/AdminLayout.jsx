'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import {
  AdminAuthProvider,
  useAdminAuth,
} from '@/components/admin/auth/AdminAuthProvider/AdminAuthProvider';
import AdminHeader from '@/components/admin/layout/AdminHeader/AdminHeader';
import AdminSidebar from '@/components/admin/layout/AdminSidebar/AdminSidebar';
import { AdminProductsProvider } from '@/hooks/admin/useAdminProducts';
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll';
import styles from './AdminLayout.module.css';

function FullPageLoader({ label = 'در حال بارگذاری پنل مدیریت…' }) {
  return (
    <div className={styles.loaderPage} role="status" aria-live="polite">
      <div className={styles.loaderStage} aria-hidden="true">
        <span className={styles.loaderHalo} />
        <span className={styles.loaderRing}>
          <span className={styles.loaderDot} />
        </span>
        <span className={styles.loaderRingInner} />
        <span className={styles.loaderMark}>MA</span>
      </div>

      <div className={styles.loaderCopy}>
        <strong className={styles.loaderBrand}>موبایل افسرپور</strong>
        <p className={styles.loaderText}>{label}</p>
      </div>

      <span className={styles.loaderTrack} aria-hidden="true">
        <span className={styles.loaderBar} />
      </span>
    </div>
  );
}

function AdminShell({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const { status, logout } = useAdminAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isGateRoute = pathname === '/admin';
  const isLoginRoute = pathname === '/admin/login';

  useLockBodyScroll(mobileOpen);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (status === 'guest' && !isGateRoute && !isLoginRoute) {
      router.replace('/admin');
    } else if (status === 'authed' && isLoginRoute) {
      router.replace('/admin');
    }
  }, [status, isGateRoute, isLoginRoute, router]);

  if (status === 'loading') {
    return <FullPageLoader />;
  }

  if (isLoginRoute) {
    if (status === 'authed') {
      return <FullPageLoader label="در حال انتقال به نمای کلی…" />;
    }
    return <div className={styles.plain}>{children}</div>;
  }

  if (status !== 'authed') {
    if (isGateRoute) {
      return <div className={styles.plain}>{children}</div>;
    }
    return <FullPageLoader label="در حال انتقال به صفحه ورود…" />;
  }

  const handleLogout = async () => {
    setMobileOpen(false);
    await logout();
    router.replace('/admin');
  };

  return (
    <div className={styles.shell}>
      <AdminSidebar
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onLogout={handleLogout}
      />

      <div className={styles.mainArea}>
        <AdminHeader onMenuClick={() => setMobileOpen(true)} />
        <main id="admin-main" className={styles.main}>
          {children}
        </main>
        <footer className={styles.footer}>
          <span>موبایل افسرپور · پنل مدیریت</span>
          <span className={styles.footerPreview}>متصل به فروشگاه</span>
        </footer>
      </div>
    </div>
  );
}

export default function AdminLayout({ children }) {
  return (
    <AdminAuthProvider>
      <AdminProductsProvider>
        <AdminShell>{children}</AdminShell>
      </AdminProductsProvider>
    </AdminAuthProvider>
  );
}
