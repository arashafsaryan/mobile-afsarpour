import Hero from "@/components/home/Hero/Hero";
import BrandStrip from "@/components/home/BrandStrip/BrandStrip";
import FeaturedProducts from "@/components/home/FeaturedProducts/FeaturedProducts";
import CategoryShowcase from "@/components/home/CategoryShowcase/CategoryShowcase";
import AccessoriesShowcase from "@/components/home/AccessoriesShowcase/AccessoriesShowcase";
import RepairFeature from "@/components/home/RepairFeature/RepairFeature";
import AboutFeature from "@/components/home/AboutFeature/AboutFeature";
import WhyUs from "@/components/home/WhyUs/WhyUs";
import Testimonials from "@/components/home/Testimonials/Testimonials";
import WhatsAppBanner from "@/components/home/WhatsAppBanner/WhatsAppBanner";
import { ownerImages } from "@/utils/assets";

export default function HomePage() {
  return (
    <>
      <Hero portraitSrc="/images/owner/hero-portrait.webp" />;
      <BrandStrip />
      <FeaturedProducts />
      <CategoryShowcase />
      <AccessoriesShowcase />
      <RepairFeature />
      <AboutFeature />
      <WhyUs />
      <Testimonials />
      <WhatsAppBanner />
    </>
  );
}
