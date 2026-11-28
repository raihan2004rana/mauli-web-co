import { HeroSection } from '@/components/home/HeroSection';
import { FeaturedPortfolioSection } from '@/components/home/FeaturedPortfolioSection';
import { ServicesOverviewSection } from '@/components/home/ServicesOverviewSection';
import { ProductizedServicesPreview } from '@/components/home/ProductizedServicesPreview';
import { StudioStatementSection } from '@/components/home/StudioStatementSection';
import { DevelopmentProcessSection } from '@/components/home/DevelopmentProcessSection';
import { FaqSection } from '@/components/home/FaqSection';
import { FinalCtaSection } from '@/components/home/FinalCtaSection';

export default function HomePage() {
  return (
    <>
      {/* A. Hero Section (Bold visual composition & headline) */}
      <HeroSection />

      {/* B. Selected Work / Portfolio (Asymmetric exhibition) */}
      <FeaturedPortfolioSection />

      {/* C. Services Section (3 distinct platform blocks) */}
      <ServicesOverviewSection />

      {/* D. Productized Services (Ready-to-buy packages) */}
      <ProductizedServicesPreview />

      {/* E. About / Studio Section (Concise confident statement) */}
      <StudioStatementSection />

      {/* F. Process Section (01 Discover to 05 Deliver) */}
      <DevelopmentProcessSection />

      {/* G. FAQ Section (Concise answers before commitment) */}
      <FaqSection />

      {/* H. Final CTA (Contrasting deep black block) */}
      <FinalCtaSection />
    </>
  );
}
