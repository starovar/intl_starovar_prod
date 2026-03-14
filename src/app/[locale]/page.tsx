import DeliverySection from "@/components/delivery/DeliverySection";
import FaqSection from "@/components/faq/FaqSection";
import ContactForm from "@/components/forms/ContactForm";
import HeroSection from "@/components/hero/HeroSection";
import BrandStoresSection from "@/components/herobrandstores/BrandStoresSection";
import PartnerMarquee from "@/components/heromarquee/PartnerMarquee";
import ProductCatalogSection from "@/components/heroproduct/ProductCatalogSection";
import { useTranslations } from "next-intl";

export default function HomePage() {
  const t = useTranslations("Navbar");
  t("beerCompany"); // ✅ работает

  return (
    <main>
      <HeroSection />
      <ProductCatalogSection />
      <BrandStoresSection />
      <FaqSection />
      <PartnerMarquee />
      <ContactForm />
      <DeliverySection />
    </main>
  );
}
