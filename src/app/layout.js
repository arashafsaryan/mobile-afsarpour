import localFont from 'next/font/local';
import Header from '@/components/navigation/Header/Header';
import Footer from '@/components/layout/Footer/Footer';
import FloatingWhatsApp from '@/components/layout/FloatingWhatsApp/FloatingWhatsApp';
import { site } from '@/config/site';
import './globals.css';

const vazirmatn = localFont({
  src: [
    { path: './fonts/Vazirmatn-Light.woff2', weight: '300', style: 'normal' },
    { path: './fonts/Vazirmatn-Regular.woff2', weight: '400', style: 'normal' },
    { path: './fonts/Vazirmatn-Medium.woff2', weight: '500', style: 'normal' },
    { path: './fonts/Vazirmatn-SemiBold.woff2', weight: '600', style: 'normal' },
    { path: './fonts/Vazirmatn-Bold.woff2', weight: '700', style: 'normal' },
    { path: './fonts/Vazirmatn-ExtraBold.woff2', weight: '800', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-vazirmatn',
  fallback: ['Segoe UI', 'Tahoma', 'Arial', 'sans-serif'],
});

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | خرید موبایل و تعمیرات تخصصی در دهدشت`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    'موبایل افسرپور',
    'خرید گوشی دهدشت',
    'فروشگاه موبایل دهدشت',
    'تعمیرات موبایل دهدشت',
    'لوازم جانبی موبایل',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: site.locale,
    url: site.url,
    siteName: site.name,
    title: `${site.name} | انتخابی هوشمندانه، تجربه‌ای متفاوت`,
    description: site.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: site.name,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: '#0B0B0D',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl" className={vazirmatn.variable}>
      <body>
        <a href="#main-content" className="srOnly">
          رفتن به محتوای اصلی
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
