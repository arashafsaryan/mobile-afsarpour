import VpnHero from '@/components/vpn/VpnHero/VpnHero';
import VpnPlans from '@/components/vpn/VpnPlans/VpnPlans';
import JsonLd from '@/components/seo/JsonLd';
import { getVpnSettings } from '@/lib/server/vpn';
import { getSiteInfo } from '@/lib/server/siteInfo';
import { absoluteUrl, buildBreadcrumbSchema, buildGraph } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'خرید فیلترشکن V2Ray و WireGuard',
  description:
    'خرید فیلترشکن پرسرعت V2Ray و WireGuard با حجم از ۱۰ گیگ تا نامحدود. قیمت مناسب و ثبت سفارش در واتس‌اپ و روبیکا.',
  keywords: [
    'فیلترشکن',
    'خرید فیلترشکن',
    'فیلترشکن v2ray',
    'فیلترشکن wireguard',
    'وی پی ان',
    'فیلترشکن دهدشت',
  ],
  alternates: { canonical: '/vpn' },
  openGraph: {
    title: 'خرید فیلترشکن V2Ray و WireGuard | موبایل افسرپور',
    description: 'فیلترشکن پرسرعت با حجم از ۱۰ گیگ تا نامحدود؛ سفارش در واتس‌اپ و روبیکا.',
    url: '/vpn',
  },
};

export default function VpnPage() {
  const info = getSiteInfo();
  const { content, plans } = getVpnSettings();

  const graph = buildGraph([
    buildBreadcrumbSchema([
      { name: 'خانه', path: '/' },
      { name: 'فروش فیلترشکن', path: '/vpn' },
    ]),
    {
      '@type': 'ItemList',
      name: 'فیلترشکن‌های موبایل افسرپور',
      itemListElement: plans.map((plan, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'Product',
          name: plan.name,
          description: plan.tagline,
          brand: { '@type': 'Brand', name: info.name },
          offers: plan.tiers.map((tier) => ({
            '@type': 'Offer',
            name: `${plan.name} ${tier.label}`,
            price: tier.price,
            priceCurrency: 'IRR',
            availability: 'https://schema.org/InStock',
            seller: { '@id': `${info.url}/#store` },
            url: absoluteUrl('/vpn'),
          })),
        },
      })),
    },
  ]);

  return (
    <>
      <JsonLd data={graph} />
      <VpnHero />
      <VpnPlans plans={plans} content={content} />
    </>
  );
}
