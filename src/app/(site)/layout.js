import Header from '@/components/navigation/Header/Header';
import Footer from '@/components/layout/Footer/Footer';
import FloatingWhatsApp from '@/components/layout/FloatingWhatsApp/FloatingWhatsApp';
import FloatingRubika from '@/components/layout/FloatingRubika/FloatingRubika';
import ScrollReset from '@/components/common/ScrollReset/ScrollReset';
import { SiteProvider } from '@/components/common/SiteProvider/SiteProvider';
import JsonLd from '@/components/seo/JsonLd';
import {
  getPublicArticles,
  getPublicCatalog,
  getPublicCategories,
} from '@/lib/server/catalog';
import { getSiteInfo } from '@/lib/server/siteInfo';
import { buildGraph, buildStoreSchema, buildWebsiteSchema } from '@/lib/seo';
import { ownerImages } from '@/utils/assets';

export const dynamic = 'force-dynamic';

export default function SiteLayout({ children }) {
  const products = getPublicCatalog();
  const categories = getPublicCategories();
  const articles = getPublicArticles();
  const siteInfo = getSiteInfo();
  const logoSrc = ownerImages.logo;
  const siteSchema = buildGraph([
    buildStoreSchema({ logo: logoSrc, info: siteInfo }),
    buildWebsiteSchema(siteInfo),
  ]);

  return (
    <SiteProvider settings={siteInfo}>
      <JsonLd data={siteSchema} />
      <a href="#main-content" className="srOnly">
        رفتن به محتوای اصلی
      </a>
      <Header products={products} categories={categories} articles={articles} logoSrc={logoSrc} />
      <main id="main-content">{children}</main>
      <Footer />
      <FloatingWhatsApp />
      <FloatingRubika />
      <ScrollReset />
    </SiteProvider>
  );
}
