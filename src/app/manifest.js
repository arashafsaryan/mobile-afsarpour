import { site } from '@/config/site';
import { ownerImages } from '@/utils/assets';

export const dynamic = 'force-dynamic';

export default function manifest() {
  const icon = ownerImages.logo || '/icon.svg';
  return {
    name: `${site.name} | ${site.tagline}`,
    short_name: site.name,
    description: site.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#F8FAFF',
    theme_color: '#F8FAFF',
    lang: 'fa',
    dir: 'rtl',
    icons: [
      { src: icon, sizes: 'any', type: icon.endsWith('.svg') ? 'image/svg+xml' : undefined },
    ],
  };
}
