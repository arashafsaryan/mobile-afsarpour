import ContactHero from '@/components/contact/ContactHero/ContactHero';
import ContactForm from '@/components/contact/ContactForm/ContactForm';
import LocationSection from '@/components/contact/LocationSection/LocationSection';
import WhatsAppBanner from '@/components/home/WhatsAppBanner/WhatsAppBanner';
import styles from './contact.module.css';

export const metadata = {
  title: 'تماس با ما',
  description:
    'شماره تماس، واتس‌اپ و آدرس فروشگاه موبایل افسرپور در دهدشت، روبه‌روی شهرداری. فرم پیام و راه‌های ارتباطی.',
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'تماس با موبایل افسرپور',
    description: 'دهدشت، روبه‌روی شهرداری — ۰۹۱۷۸۴۴۸۷۳۸',
  },
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />

      <section className={`container ${styles.formSection}`}>
        <div className={styles.formIntro}>
          <span className={styles.eyebrow}>SEND A MESSAGE</span>
          <h2 className={styles.title}>پیام خود را بنویسید</h2>
          <p className={styles.text}>
            اگر ترجیح می‌دهید پیام بفرستید، این فرم را پر کنید. پیام شما به‌صورت متن آماده در
            واتس‌اپ باز می‌شود و خودتان آن را ارسال می‌کنید.
          </p>
          <ul className={styles.list}>
            <li>پاسخ از طرف مدیر فروشگاه انجام می‌شود.</li>
            <li>برای تعمیر، مدل گوشی و مشکل آن را بنویسید.</li>
            <li>برای خرید، محصول یا بودجه مورد نظر را ذکر کنید.</li>
          </ul>
        </div>
        <ContactForm />
      </section>

      <LocationSection />
      <WhatsAppBanner />
    </>
  );
}
