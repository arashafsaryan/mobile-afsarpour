import ServicesHero from '@/components/services/ServicesHero/ServicesHero';
import ServiceGrid from '@/components/services/ServiceGrid/ServiceGrid';
import ProcessSteps from '@/components/services/ProcessSteps/ProcessSteps';
import RepairReasons from '@/components/services/RepairReasons/RepairReasons';
import FaqAccordion from '@/components/services/FaqAccordion/FaqAccordion';
import ServiceCTA from '@/components/services/ServiceCTA/ServiceCTA';

export const metadata = {
  title: 'خدمات تعمیرات تخصصی موبایل',
  description:
    'عیب‌یابی، تعمیرات سخت‌افزاری و نرم‌افزاری موبایل در دهدشت. بررسی دقیق دستگاه پیش از تعمیر در موبایل افسرپور.',
  alternates: { canonical: '/services' },
  openGraph: {
    title: 'تعمیرات تخصصی موبایل | موبایل افسرپور',
    description: 'عیب‌یابی و تعمیرات سخت‌افزاری و نرم‌افزاری موبایل با بررسی دقیق دستگاه.',
  },
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServiceGrid />
      <ProcessSteps />
      <RepairReasons />
      <FaqAccordion />
      <ServiceCTA />
    </>
  );
}
