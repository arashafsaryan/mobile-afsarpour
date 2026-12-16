import AboutHero from '@/components/about/AboutHero/AboutHero';
import Story from '@/components/about/Story/Story';
import Values from '@/components/about/Values/Values';
import AboutCTA from '@/components/about/AboutCTA/AboutCTA';

export const metadata = {
  title: 'درباره موبایل افسرپور',
  description:
    'معرفی احمدرضا افسرپور، مدیر فروشگاه موبایل افسرپور در دهدشت؛ رویکرد کاری و ارزش‌های فروشگاه.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'درباره موبایل افسرپور | احمدرضا افسرپور',
    description: 'فروشگاه موبایل، لوازم جانبی و تعمیرات تخصصی در دهدشت.',
  },
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <Story />
      <Values />
      <AboutCTA />
    </>
  );
}
