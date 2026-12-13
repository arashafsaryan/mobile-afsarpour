export const site = {
  name: 'موبایل افسرپور',
  nameLatin: 'MOBILE AFSARPOUR',
  owner: 'احمدرضا افسرپور',
  tagline: 'انتخابی هوشمندانه، تجربه‌ای متفاوت',
  description:
    'فروشگاه موبایل افسرپور در دهدشت؛ خرید و فروش موبایل، لوازم جانبی اورجینال و تعمیرات تخصصی موبایل.',
  phone: '09178448738',
  phoneDisplay: '09178448738',
  whatsapp: '989178448738',
  address: 'دهدشت، روبه‌روی شهرداری',
  city: 'دهدشت',
  province: 'کهگیلویه و بویراحمد',
  url: 'https://mobile-afsarpour.example',
  locale: 'fa_IR',
  emailPlaceholder: '—',
  hoursPlaceholder: 'ساعات کاری: در حال تکمیل',
  mapUrl: 'https://maps.google.com/?q=دهدشت+شهرداری',
};

export const routes = {
  home: '/',
  products: '/products',
  services: '/services',
  about: '/about',
  contact: '/contact',
};

export const navLinks = [
  { title: 'خانه', href: '/' },
  { title: 'فروشگاه', href: '/products' },
  { title: 'خدمات تعمیرات', href: '/services' },
  { title: 'درباره ما', href: '/about' },
  { title: 'تماس با ما', href: '/contact' },
];

export const socials = [
  { title: 'واتس‌اپ', href: `https://wa.me/${site.whatsapp}`, icon: 'whatsapp' },
  { title: 'تماس تلفنی', href: `tel:${site.phone}`, icon: 'phone' },
];
