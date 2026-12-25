import { site } from '@/config/site';

export const absoluteUrl = (path = '/') => {
  if (!path) return site.url;
  if (/^https?:\/\//i.test(path)) return path;
  return `${site.url}${path.startsWith('/') ? path : `/${path}`}`;
};

const storeId = () => `${site.url}/#store`;
const websiteId = () => `${site.url}/#website`;

export const buildStoreSchema = ({ logo = '', info = site } = {}) => {
  const image = logo ? absoluteUrl(logo) : absoluteUrl('/images/owner/store.webp');
  return {
    '@type': ['Store', 'MobilePhoneStore', 'LocalBusiness'],
    '@id': storeId(),
    name: info.name,
    alternateName: site.nameLatin,
    description: info.description,
    url: site.url,
    telephone: `+98${info.phone.replace(/^0/, '')}`,
    email: info.email,
    image,
    ...(logo ? { logo: absoluteUrl(logo) } : {}),
    priceRange: site.priceRange,
    currenciesAccepted: 'IRR',
    address: {
      '@type': 'PostalAddress',
      streetAddress: info.address,
      addressLocality: info.city,
      addressRegion: info.province,
      addressCountry: site.country,
    },
    areaServed: {
      '@type': 'City',
      name: info.city,
    },
    openingHoursSpecification: (info.openingHours || site.openingHours).map((entry) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: entry.days.map((day) => `https://schema.org/${day}`),
      opens: entry.opens,
      closes: entry.closes,
    })),
    founder: {
      '@type': 'Person',
      name: info.owner,
    },
    sameAs: [`https://wa.me/${info.whatsapp}`, info.rubika, info.instagram],
    hasMap: info.mapUrl,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${site.url}/products?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
};

export const buildWebsiteSchema = (info = site) => ({
  '@type': 'WebSite',
  '@id': websiteId(),
  url: site.url,
  name: info.name,
  description: info.description,
  inLanguage: 'fa-IR',
  publisher: { '@id': storeId() },
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: `${site.url}/products?q={search_term_string}`,
    },
    'query-input': 'required name=search_term_string',
  },
});

export const buildGraph = (nodes) => ({
  '@context': 'https://schema.org',
  '@graph': nodes,
});

export const buildBreadcrumbSchema = (items = []) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});

export const buildProductSchema = (product, { brandName = '', categoryName = '' } = {}) => {
  const images = (product.images || []).map((image) => absoluteUrl(image.url)).filter(Boolean);
  const productUrl = absoluteUrl(`/products/${product.slug}`);

  return {
    '@type': 'Product',
    '@id': `${productUrl}#product`,
    name: product.name,
    alternateName: product.nameLatin || undefined,
    description: product.shortDescription || product.description || undefined,
    sku: product.id || product.slug,
    mpn: product.slug,
    category: categoryName || undefined,
    url: productUrl,
    ...(images.length ? { image: images } : {}),
    ...(brandName ? { brand: { '@type': 'Brand', name: brandName } } : {}),
    ...(product.colors?.length
      ? {
          color: product.colors.join('، '),
        }
      : {}),
    ...(Array.isArray(product.specs) && product.specs.length
      ? {
          additionalProperty: product.specs.map((spec) => ({
            '@type': 'PropertyValue',
            name: spec.label,
            value: spec.value,
          })),
        }
      : {}),
    offers: {
      '@type': 'Offer',
      url: productUrl,
      // Store prices are stored in Toman. Schema.org IRR is Rial (1 Toman = 10 Rial).
      price: Number(product.price) * 10,
      priceCurrency: 'IRR',
      availability: product.inStock
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: { '@id': storeId() },
    },
  };
};

export const buildFaqSchema = (faq = []) => ({
  '@type': 'FAQPage',
  mainEntity: faq.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
});
