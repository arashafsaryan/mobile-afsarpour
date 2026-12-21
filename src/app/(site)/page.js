import Hero from "@/components/home/Hero/Hero";
import BrandStrip from "@/components/home/BrandStrip/BrandStrip";
import FeaturedProducts from "@/components/home/FeaturedProducts/FeaturedProducts";
import CategoryShowcase from "@/components/home/CategoryShowcase/CategoryShowcase";
import AccessoriesShowcase from "@/components/home/AccessoriesShowcase/AccessoriesShowcase";
import RepairFeature from "@/components/home/RepairFeature/RepairFeature";
import AboutFeature from "@/components/home/AboutFeature/AboutFeature";
import WhyUs from "@/components/home/WhyUs/WhyUs";
import WhatsAppBanner from "@/components/home/WhatsAppBanner/WhatsAppBanner";
import { ownerImages } from "@/utils/assets";
import { getPublicCatalog, getPublicCategories } from "@/lib/server/catalog";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const products = getPublicCatalog();
  const categories = getPublicCategories();
  const featured = products.filter((product) => product.featured).slice(0, 4);

  return (
    <>
      <Hero portraitSrc={ownerImages.hero || "/images/owner/hero-portrait.webp"} />
      <BrandStrip />
      <FeaturedProducts products={featured} />
      <CategoryShowcase categories={categories} />
      <AccessoriesShowcase products={products} />
      <RepairFeature />
      <AboutFeature />
      <WhyUs />
      <WhatsAppBanner />
    </>
  );
}
