'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BookOpen,
  ExternalLink,
  Layers,
  LayoutDashboard,
  LogOut,
  Package,
  PlusCircle,
  Settings,
  Store,
  Wifi,
  X,
} from 'lucide-react';
import styles from './AdminSidebar.module.css';

const workspaceLinks = [
  { href: '/admin', label: 'نمای کلی', icon: LayoutDashboard, match: 'overview' },
  { href: '/admin/products', label: 'محصولات', icon: Package, match: 'products' },
  { href: '/admin/products/new', label: 'افزودن محصول', icon: PlusCircle, match: 'new' },
  { href: '/admin/categories', label: 'دسته‌بندی‌ها', icon: Layers, match: 'categories' },
  { href: '/admin/articles', label: 'مقالات آموزشی', icon: BookOpen, match: 'articles' },
  { href: '/admin/vpn', label: 'صفحه فیلترشکن', icon: Wifi, match: 'vpn' },
];

const isLinkActive = (pathname, key) => {
  if (key === 'overview') return pathname === '/admin';
  if (key === 'new') return pathname === '/admin/products/new';
  if (key === 'categories') return pathname.startsWith('/admin/categories');
  if (key === 'articles') return pathname.startsWith('/admin/articles');
  if (key === 'vpn') return pathname.startsWith('/admin/vpn');
  return (
    pathname === '/admin/products' ||
    (pathname.startsWith('/admin/products/') && pathname !== '/admin/products/new')
  );
};

/** Right-side RTL navigation. Becomes a drawer below 1024px. */
export default function AdminSidebar({ open, onClose, onLogout }) {
  const pathname = usePathname();

  return (
    <>
      <button
        type="button"
        className={`${styles.overlay} ${open ? styles.overlayOpen : ''}`}
        onClick={onClose}
        aria-label="بستن منو"
        tabIndex={open ? 0 : -1}
      />

      <aside className={`${styles.sidebar} ${open ? styles.open : ''}`} aria-label="منوی مدیریت">
        <div className={styles.top}>
          <Link href="/admin" className={styles.brand} onClick={onClose}>
            <span className={styles.mark} aria-hidden="true">
              MA
            </span>
            <span className={styles.brandText}>
              <strong>موبایل افسرپور</strong>
              <span>پنل مدیریت فروشگاه</span>
            </span>
          </Link>
          <button
            type="button"
            className={styles.closeMobile}
            onClick={onClose}
            aria-label="بستن منو"
          >
            <X size={19} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        <nav className={styles.nav} aria-label="بخش‌های پنل مدیریت">
          <span className={styles.sectionLabel}>فضای کاری</span>
          <ul className={styles.list}>
            {workspaceLinks.map((item) => {
              const Icon = item.icon;
              const active = isLinkActive(pathname, item.match);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={styles.link}
                    data-active={active}
                    aria-current={active ? 'page' : undefined}
                    onClick={onClose}
                  >
                    <Icon size={18} strokeWidth={1.9} aria-hidden="true" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <span className={styles.sectionLabel}>فروشگاه</span>
          <ul className={styles.list}>
            <li>
              <Link
                href="/"
                target="_blank"
                rel="noreferrer"
                className={styles.link}
                onClick={onClose}
              >
                <Store size={18} strokeWidth={1.9} aria-hidden="true" />
                <span>مشاهده فروشگاه</span>
                <ExternalLink
                  size={14}
                  strokeWidth={1.8}
                  className={styles.externalIcon}
                  aria-hidden="true"
                />
              </Link>
            </li>
            <li>
              <span
                className={`${styles.link} ${styles.disabledLink}`}
                aria-disabled="true"
                title="تنظیمات در مرحله بعد اضافه می‌شود"
              >
                <Settings size={18} strokeWidth={1.9} aria-hidden="true" />
                <span>تنظیمات</span>
                <span className={styles.soon}>به‌زودی</span>
              </span>
            </li>
          </ul>
        </nav>

        <div className={styles.bottom}>
          <div className={styles.previewNote}>
            <span className={styles.previewDot} aria-hidden="true" />
            <span>
              نسخه فروشگاه
              <small>تغییرات روی سرور ذخیره می‌شود.</small>
            </span>
          </div>

          <div className={styles.identity}>
            <span className={styles.avatar} aria-hidden="true">
              ا
            </span>
            <span className={styles.identityText}>
              <strong>احمدرضا افسرپور</strong>
              <span>مدیر فروشگاه</span>
            </span>
          </div>

          <button type="button" className={styles.logout} onClick={onLogout}>
            <LogOut size={17} strokeWidth={1.9} aria-hidden="true" />
            <span>خروج از حساب</span>
          </button>
        </div>
      </aside>
    </>
  );
}
