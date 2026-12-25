import ContactHero from '@/components/contact/ContactHero/ContactHero';
import ContactForm from '@/components/contact/ContactForm/ContactForm';
import LocationSection from '@/components/contact/LocationSection/LocationSection';
import WhatsAppBanner from '@/components/home/WhatsAppBanner/WhatsAppBanner';
import JsonLd from '@/components/seo/JsonLd';
import { getSiteInfo } from '@/lib/server/siteInfo';
import { absoluteUrl, buildBreadcrumbSchema, buildGraph } from '@/lib/seo';
import styles from './contact.module.css';

export function generateMetadata() {
  const info = getSiteInfo();
  const summary = `${info.address} — ${info.phoneDisplay}`;
  return {
    title: 'تماس با ما',
    description: `شماره تماس، واتس‌اپ، روبیکا، ایمیل و آدرس ${info.name} در ${info.city}. فرم پیام و راه‌های ارتباطی.`,
    keywords: [`تماس با ${info.name}`, `شماره فروشگاه موبایل ${info.city}`, `آدرس ${info.name}`, 'روبیکا'],
    alternates: { canonical: '/contact' },
    openGraph: {
      title: `تماس با ${info.name}`,
      description: summary,
      url: '/contact',
    },
    twitter: {
      card: 'summary_large_image',
      title: `تماس با ${info.name}`,
      description: summary,
    },
  };
}

export default function ContactPage() {
  const info = getSiteInfo();
  const graph = buildGraph([
    buildBreadcrumbSchema([
      { name: 'خانه', path: '/' },
      { name: 'تماس با ما', path: '/contact' },
    ]),
    {
      '@type': 'ContactPage',
      name: `تماس با ${info.name}`,
      url: absoluteUrl('/contact'),
      about: { '@id': `${info.url}/#store` },
    },
  ]);

  return (
    <>
      <JsonLd data={graph} />
      <ContactHero />

      <section className={`container ${styles.formSection}`}>
        <div className={styles.formIntro}>
          <span className={styles.eyebrow}>SEND A MESSAGE</span>
          <h2 className={styles.title}>پیام خود را بنویسید</h2>
          <p className={styles.text}>
            اگر ترجیح می‌دهید پیام بفرستید، این فرم را پر کنید. پیام شما به‌صورت متن آماده در
            واتس‌اپ باز می‌شود و خودتان آن را ارسال می‌کنید. در روبیکا هم می‌توانید مستقیم پیام
            بدهید.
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
