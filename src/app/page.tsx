import { BentoWelcomingGrid } from '@/components/home/BentoWelcomingGrid';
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
      {/* 1. Welcoming Bento Grid Dashboard (Modular colored platform hubs) */}
      <BentoWelcomingGrid />

      {/* 2. Interactive Feature Sequencer & Showcase Stage */}
      <HeroSection />

      {/* 3. Selected Work / Portfolio (Asymmetric exhibition) */}
      <FeaturedPortfolioSection />

      {/* 4. Services Section (3 distinct platform blocks) */}
      <ServicesOverviewSection />

      {/* 5. Productized Services (Ready-to-buy packages) */}
      <ProductizedServicesPreview />

      {/* 6. About / Studio Section (Concise confident statement) */}
      <StudioStatementSection />

      {/* 7. Process Section (01 Discover to 05 Deliver) */}
      <DevelopmentProcessSection />

      {/* 8. FAQ Section (Concise answers before commitment) */}
      <FaqSection />

      {/* 9. Final CTA (Contrasting deep black block) */}
      <FinalCtaSection />
    </>
  );
}
