import Hero from "@/components/home/Hero/Hero";
import BrandStrip from "@/components/home/BrandStrip/BrandStrip";
import FeaturedProducts from "@/components/home/FeaturedProducts/FeaturedProducts";
import CategoryShowcase from "@/components/home/CategoryShowcase/CategoryShowcase";
import AccessoriesShowcase from "@/components/home/AccessoriesShowcase/AccessoriesShowcase";
import RepairFeature from "@/components/home/RepairFeature/RepairFeature";
import HomeArticles from "@/components/home/HomeArticles/HomeArticles";
import AboutFeature from "@/components/home/AboutFeature/AboutFeature";
import WhyUs from "@/components/home/WhyUs/WhyUs";
import WhatsAppBanner from "@/components/home/WhatsAppBanner/WhatsAppBanner";
import { ownerImages } from "@/utils/assets";
import {
  getPublicCatalog,
  getPublicCategories,
  getPublicArticles,
} from "@/lib/server/catalog";

export const dynamic = "force-dynamic";

/** Pick a balanced mix of hardware and software articles. */
function pickFeaturedArticles(articles, limit = 3) {
  const list = Array.isArray(articles) ? articles : [];
  const buckets = {
    hardware: list.filter((item) => item.category === 'hardware'),
    software: list.filter((item) => item.category === 'software'),
  };
  const order = ['hardware', 'software'];
  const picked = [];
  while (picked.length < limit && (buckets.hardware.length || buckets.software.length)) {
    let added = false;
    for (const category of order) {
      const item = buckets[category].shift();
      if (item) {
        picked.push(item);
        added = true;
        if (picked.length >= limit) break;
      }
    }
    if (!added) break;
  }
  return picked;
}

export default function HomePage() {
  const products = getPublicCatalog();
  const categories = getPublicCategories();
  const featured = products.filter((product) => product.featured).slice(0, 4);
  const articles = pickFeaturedArticles(getPublicArticles(), 3);

  return (
    <>
      <Hero portraitSrc={ownerImages.hero || "/images/owner/hero-portrait.webp"} />
      <BrandStrip />
      <FeaturedProducts products={featured} />
      <CategoryShowcase categories={categories} />
      <AccessoriesShowcase products={products} />
      <RepairFeature />
      <HomeArticles articles={articles} />
      <AboutFeature />
      <WhyUs />
      <WhatsAppBanner />
    </>
  );
}
