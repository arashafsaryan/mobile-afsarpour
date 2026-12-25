const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://mobile-afsarpour.example').replace(/\/+$/, '');
const rubikaHandle = 'Mobile_afsarpour';
const rubikaUrl = process.env.NEXT_PUBLIC_RUBIKA_URL || `https://rubika.ir/${rubikaHandle}`;
const instagramHandle = 'mobile.afsarpour';
const instagramUrl =
  process.env.NEXT_PUBLIC_INSTAGRAM_URL || `https://www.instagram.com/${instagramHandle}`;
const openingDays = ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'];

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
  rubika: rubikaUrl,
  rubikaHandle,
  // Deep link that opens the chat with this username inside the Rubika app.
  rubikaDeepLink: `rubika://r.rubika.ir/${rubikaHandle}`,
  instagram: instagramUrl,
  instagramHandle,
  email: 'ahmadreza.a5182479@gmail.com',
  address: 'دهدشت، روبه‌روی شهرداری',
  city: 'دهدشت',
  province: 'کهگیلویه و بویراحمد',
  country: 'IR',
  url: siteUrl,
  locale: 'fa_IR',
  hours: 'شنبه تا پنجشنبه، ۹ تا ۱۳ و ۱۶ تا ۲۱',
  hoursShort: 'شنبه تا پنجشنبه · ۹ تا ۱۳ و ۱۶ تا ۲۱',
  openingHours: [
    { days: openingDays, opens: '09:00', closes: '13:00' },
    { days: openingDays, opens: '16:00', closes: '21:00' },
  ],
  priceRange: '$$',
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
  { title: 'روبیکا', href: site.rubika, icon: 'rubika' },
  { title: 'اینستاگرام', href: site.instagram, icon: 'instagram' },
  { title: 'تماس تلفنی', href: `tel:${site.phone}`, icon: 'phone' },
];
