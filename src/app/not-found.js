import Link from 'next/link';
import { ArrowRight, Search } from 'lucide-react';
import styles from './not-found.module.css';

export const metadata = { title: 'صفحه پیدا نشد' };

export default function NotFound() {
  return (
    <section className={styles.wrapper}>
      <div className={`container ${styles.inner}`}>
        <span className={styles.code}>۴۰۴</span>
        <h1 className={styles.title}>این صفحه در فروشگاه پیدا نشد</h1>
        <p className={styles.text}>
          ممکن است آدرس تغییر کرده باشد یا محصول حذف شده باشد. از فروشگاه یا خدمات تعمیرات
          شروع کنید.
        </p>
        <div className={styles.actions}>
          <Link href="/products" className={styles.primary}>
            <Search size={16} strokeWidth={1.8} />
            رفتن به فروشگاه
          </Link>
          <Link href="/" className={styles.secondary}>
            صفحه اصلی
            <ArrowRight size={16} strokeWidth={1.8} />
          </Link>
        </div>
      </div>
    </section>
  );
}
