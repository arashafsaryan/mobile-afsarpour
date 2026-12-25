import AboutHero from '@/components/about/AboutHero/AboutHero';
import Story from '@/components/about/Story/Story';
import Values from '@/components/about/Values/Values';
import AboutCTA from '@/components/about/AboutCTA/AboutCTA';
import JsonLd from '@/components/seo/JsonLd';
import { getSiteInfo } from '@/lib/server/siteInfo';
import { absoluteUrl, buildBreadcrumbSchema, buildGraph } from '@/lib/seo';

export function generateMetadata() {
  const info = getSiteInfo();
  return {
    title: `درباره ${info.name}`,
    description: `معرفی ${info.owner}، مدیر ${info.name} در ${info.city}؛ رویکرد کاری و ارزش‌های فروشگاه.`,
    keywords: [`درباره ${info.name}`, info.owner, `فروشگاه موبایل ${info.city}`],
    alternates: { canonical: '/about' },
    openGraph: {
      title: `درباره ${info.name} | ${info.owner}`,
      description: `فروشگاه موبایل، لوازم جانبی و تعمیرات تخصصی در ${info.city}.`,
      url: '/about',
    },
    twitter: {
      card: 'summary_large_image',
      title: `درباره ${info.name} | ${info.owner}`,
      description: `فروشگاه موبایل، لوازم جانبی و تعمیرات تخصصی در ${info.city}.`,
    },
  };
}

export default function AboutPage() {
  const info = getSiteInfo();
  const graph = buildGraph([
    buildBreadcrumbSchema([
      { name: 'خانه', path: '/' },
      { name: 'درباره ما', path: '/about' },
    ]),
    {
      '@type': 'AboutPage',
      '@id': absoluteUrl('/about#page'),
      url: absoluteUrl('/about'),
      name: `درباره ${info.name}`,
      description: `معرفی فروشگاه و رویکرد کاری ${info.owner} در ${info.city}.`,
      isPartOf: { '@id': `${info.url}/#website` },
      about: { '@id': `${info.url}/#store` },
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
