'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { CalendarDays, Menu, Store } from 'lucide-react';
import AdminButton from '@/components/admin/ui/AdminButton/AdminButton';
import styles from './AdminHeader.module.css';

const getPageMeta = (pathname) => {
  if (pathname === '/admin') {
    return { title: 'نمای کلی', subtitle: 'خلاصه وضعیت کاتالوگ فروشگاه' };
  }
  if (pathname === '/admin/products/new') {
    return { title: 'افزودن محصول', subtitle: 'ساخت محصول جدید برای فروشگاه' };
  }
  if (pathname === '/admin/products') {
    return { title: 'محصولات', subtitle: 'جستجو، فیلتر و مدیریت محصولات' };
  }
  if (pathname.startsWith('/admin/products/')) {
    return { title: 'ویرایش محصول', subtitle: 'به‌روزرسانی اطلاعات و تصاویر محصول' };
  }
  return { title: 'پنل مدیریت', subtitle: 'مدیریت محصولات موبایل افسرپور' };
};

/** Sticky top bar for the admin workspace. */
export default function AdminHeader({ onMenuClick }) {
  const pathname = usePathname();
  const { title, subtitle } = getPageMeta(pathname);
  const [dateLabel, setDateLabel] = useState('');

  useEffect(() => {
    try {
      const formatted = new Intl.DateTimeFormat('fa-IR', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
      }).format(new Date());
      setDateLabel(formatted);
    } catch {
      setDateLabel('');
    }
  }, []);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.left}>
          <button
            type="button"
            className={styles.menuButton}
            onClick={onMenuClick}
            aria-label="باز کردن منو"
          >
            <Menu size={20} strokeWidth={2} aria-hidden="true" />
          </button>
          <div className={styles.heading}>
            <h1 className={styles.title}>{title}</h1>
            <p className={styles.subtitle}>{subtitle}</p>
          </div>
        </div>

        <div className={styles.actions}>
          {dateLabel ? (
            <span className={styles.date}>
              <CalendarDays size={15} strokeWidth={1.8} aria-hidden="true" />
              <span>{dateLabel}</span>
            </span>
          ) : null}

          <AdminButton
            href="/"
            target="_blank"
            rel="noreferrer"
            variant="secondary"
            size="sm"
            icon={<Store size={15} strokeWidth={1.9} aria-hidden="true" />}
            className={styles.storeButton}
          >
            مشاهده فروشگاه
          </AdminButton>

          <span className={styles.avatar} title="احمدرضا افسرپور — مدیر فروشگاه">
            <span aria-hidden="true">ا</span>
            <span className={styles.avatarText}>
              <strong>احمدرضا افسرپور</strong>
              <small>مدیر فروشگاه</small>
            </span>
          </span>
        </div>
      </div>
    </header>
  );
}
