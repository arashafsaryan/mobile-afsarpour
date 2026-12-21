import ServicesHero from '@/components/services/ServicesHero/ServicesHero';
import ServiceGrid from '@/components/services/ServiceGrid/ServiceGrid';
import ProcessSteps from '@/components/services/ProcessSteps/ProcessSteps';
import RepairReasons from '@/components/services/RepairReasons/RepairReasons';
import FaqAccordion from '@/components/services/FaqAccordion/FaqAccordion';
import ServiceCTA from '@/components/services/ServiceCTA/ServiceCTA';
import JsonLd from '@/components/seo/JsonLd';
import { services, repairFaq } from '@/data/services';
import { site } from '@/config/site';
import { absoluteUrl, buildBreadcrumbSchema, buildFaqSchema, buildGraph } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'خدمات تعمیرات تخصصی موبایل',
  description:
    'عیب‌یابی، تعمیرات سخت‌افزاری و نرم‌افزاری موبایل در دهدشت. بررسی دقیق دستگاه پیش از تعمیر در موبایل افسرپور.',
  keywords: [
    'تعمیرات موبایل دهدشت',
    'تعمیر گوشی دهدشت',
    'عیب‌یابی موبایل',
    'تعمیرات سخت‌افزاری موبایل',
    'تعمیرات نرم‌افزاری موبایل',
    'تعمیرگاه موبایل دهدشت',
  ],
  alternates: { canonical: '/services' },
  openGraph: {
    title: 'تعمیرات تخصصی موبایل | موبایل افسرپور',
    description: 'عیب‌یابی و تعمیرات سخت‌افزاری و نرم‌افزاری موبایل با بررسی دقیق دستگاه.',
    url: '/services',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'تعمیرات تخصصی موبایل | موبایل افسرپور',
    description: 'عیب‌یابی و تعمیرات سخت‌افزاری و نرم‌افزاری موبایل در دهدشت.',
  },
};

export default function ServicesPage() {
  const graph = buildGraph([
    buildBreadcrumbSchema([
      { name: 'خانه', path: '/' },
      { name: 'خدمات تعمیرات', path: '/services' },
    ]),
    ...services.map((service) => ({
      '@type': 'Service',
      name: service.title,
      description: service.detail,
      url: absoluteUrl(`/services#${service.slug}`),
      provider: { '@id': `${site.url}/#store` },
      areaServed: { '@type': 'City', name: site.city },
      serviceType: 'تعمیرات موبایل',
    })),
    buildFaqSchema(repairFaq),
  ]);

  return (
    <>
      <JsonLd data={graph} />
      <ServicesHero />
      <ServiceGrid />
      <ProcessSteps />
      <RepairReasons />
      <FaqAccordion />
      <ServiceCTA />
    </>
  );
}
