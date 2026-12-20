import Link from 'next/link';
import { ArrowRight, Search } from 'lucide-react';
import Header from '@/components/navigation/Header/Header';
import Footer from '@/components/layout/Footer/Footer';
import FloatingWhatsApp from '@/components/layout/FloatingWhatsApp/FloatingWhatsApp';
import FloatingRubika from '@/components/layout/FloatingRubika/FloatingRubika';
import { getPublicCatalog } from '@/lib/server/catalog';
import { ownerImages } from '@/utils/assets';
import styles from './not-found.module.css';

export const metadata = {
  title: 'صفحه پیدا نشد',
  robots: { index: false, follow: false },
};

export default function NotFound() {
  let products = [];
  try {
    products = getPublicCatalog();
  } catch {
    products = [];
  }

  return (
    <>
      <a href="#main-content" className="srOnly">
        رفتن به محتوای اصلی
      </a>
      <Header products={products} logoSrc={ownerImages.logo} />
      <main id="main-content">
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
      </main>
      <Footer />
      <FloatingWhatsApp />
      <FloatingRubika />
    </>
  );
}
