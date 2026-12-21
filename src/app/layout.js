import localFont from 'next/font/local';
import { site } from '@/config/site';
import { ownerImages } from '@/utils/assets';
import ThemeProvider from '@/components/common/ThemeProvider/ThemeProvider';
import './globals.css';

const vazirmatn = localFont({
  src: [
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

const logoSrc = ownerImages.logo;
const ogImage = logoSrc || ownerImages.store || '/images/owner/store.webp';
const verification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

/* Runs before first paint. Light is always the default; only a saved choice overrides it. */
const themeInitScript = `(function(){try{var k='mobile-afsarpour-theme';var s=localStorage.getItem(k);var t=(s==='dark'||s==='light')?s:'light';document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme='light';}try{var c=navigator.connection||{};var m=navigator.deviceMemory||8;var h=navigator.hardwareConcurrency||8;if(c.saveData||m<=2||h<=2){document.documentElement.dataset.perf='low';}}catch(e){}})();`;

export const metadata = {
  metadataBase: new URL(site.url),
  applicationName: site.name,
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
    'خرید موبایل کهگیلویه و بویراحمد',
    'تعمیر گوشی دهدشت',
    'آیفون در دهدشت',
    'سامسونگ در دهدشت',
    'شارژر و هندزفری دهدشت',
  ],
  authors: [{ name: site.owner, url: site.url }],
  creator: site.owner,
  publisher: site.name,
  category: 'technology',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: site.locale,
    url: site.url,
    siteName: site.name,
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: `${site.name} — ${site.tagline}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
    images: [ogImage],
  },
  icons: {
    icon: logoSrc || '/icon.svg',
    apple: logoSrc || '/icon.svg',
  },
  manifest: '/manifest.webmanifest',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  ...(verification ? { verification: { google: verification } } : {}),
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
};

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F8FAFF' },
    { media: '(prefers-color-scheme: dark)', color: '#111827' },
  ],
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'light dark',
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl" className={vazirmatn.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
