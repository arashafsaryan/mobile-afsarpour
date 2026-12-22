export const navigation = {
  primary: [
    { title: 'خانه', href: '/' },
    { title: 'فروشگاه', href: '/products' },
    { title: 'خدمات تعمیرات', shortTitle: 'خدمات', href: '/services' },
    { title: 'مقالات', href: '/articles' },
    { title: 'درباره ما', href: '/about' },
    { title: 'تماس با ما', href: '/contact' },
  ],
  footer: [
    {
      title: 'فروشگاه',
      links: [
        { title: 'همه محصولات', href: '/products' },
        { title: 'گوشی موبایل', href: '/products?category=mobile-phones' },
        { title: 'لوازم جانبی', href: '/products?category=accessories' },
        { title: 'شارژر و کابل', href: '/products?category=chargers' },
      ],
    },
    {
      title: 'خدمات',
      links: [
        { title: 'تعمیرات تخصصی', href: '/services' },
        { title: 'تعمیرات سخت‌افزاری', href: '/services#services' },
        { title: 'تعمیرات نرم‌افزاری', href: '/services#software-services' },
        { title: 'مقالات سخت‌افزار', href: '/articles?category=hardware' },
        { title: 'مقالات نرم‌افزار', href: '/articles?category=software' },
        { title: 'همه مقالات', href: '/articles' },
      ],
    },
    {
      title: 'فروشگاه ما',
      links: [
        { title: 'درباره موبایل افسرپور', href: '/about' },
        { title: 'تماس با ما', href: '/contact' },
        { title: 'موقعیت فروشگاه', href: '/contact#location' },
      ],
    },
  ],
};

export const homeSections = [
  { id: 'brands', title: 'برندها' },
  { id: 'featured', title: 'محصولات ویژه' },
  { id: 'categories', title: 'دسته‌بندی‌ها' },
  { id: 'repair', title: 'تعمیرات' },
  { id: 'about', title: 'درباره ما' },
  { id: 'contact', title: 'تماس' },
];
