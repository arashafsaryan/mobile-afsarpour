import AboutHero from '@/components/about/AboutHero/AboutHero';
import Story from '@/components/about/Story/Story';
import Values from '@/components/about/Values/Values';
import AboutCTA from '@/components/about/AboutCTA/AboutCTA';
import JsonLd from '@/components/seo/JsonLd';
import { site } from '@/config/site';
import { absoluteUrl, buildBreadcrumbSchema, buildGraph } from '@/lib/seo';

export const metadata = {
  title: 'درباره موبایل افسرپور',
  description:
    'معرفی احمدرضا افسرپور، مدیر فروشگاه موبایل افسرپور در دهدشت؛ رویکرد کاری و ارزش‌های فروشگاه.',
  keywords: ['درباره موبایل افسرپور', 'احمدرضا افسرپور', 'فروشگاه موبایل دهدشت'],
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'درباره موبایل افسرپور | احمدرضا افسرپور',
    description: 'فروشگاه موبایل، لوازم جانبی و تعمیرات تخصصی در دهدشت.',
    url: '/about',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'درباره موبایل افسرپور | احمدرضا افسرپور',
    description: 'فروشگاه موبایل، لوازم جانبی و تعمیرات تخصصی در دهدشت.',
  },
};

export default function AboutPage() {
  const graph = buildGraph([
    buildBreadcrumbSchema([
      { name: 'خانه', path: '/' },
      { name: 'درباره ما', path: '/about' },
    ]),
    {
      '@type': 'AboutPage',
      '@id': absoluteUrl('/about#page'),
      url: absoluteUrl('/about'),
      name: `درباره ${site.name}`,
      description: 'معرفی فروشگاه و رویکرد کاری احمدرضا افسرپور در دهدشت.',
      isPartOf: { '@id': `${site.url}/#website` },
      about: { '@id': `${site.url}/#store` },
    },
  ]);

  return (
    <>
      <JsonLd data={graph} />
      <AboutHero />
      <Story />
      <Values />
      <AboutCTA />
    </>
  );
}
