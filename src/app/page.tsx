import { HeroSection } from '@/components/home/HeroSection';
import { PlatformMatchmakerWizard } from '@/components/home/PlatformMatchmakerWizard';
import { StudioManifestoSection } from '@/components/home/StudioManifestoSection';
import { FeaturedPortfolioSection } from '@/components/home/FeaturedPortfolioSection';
import { ServicesOverviewSection } from '@/components/home/ServicesOverviewSection';
import AgencyScopeCalculator from '@/components/home/AgencyScopeCalculator';
import { DevelopmentProcessSection } from '@/components/home/DevelopmentProcessSection';
import { ProductizedServicesPreview } from '@/components/home/ProductizedServicesPreview';
import { StudioStatementSection } from '@/components/home/StudioStatementSection';
import { PlatformComparisonSection } from '@/components/home/PlatformComparisonSection';
import { PricingSection } from '@/components/home/PricingSection';
import { TestimonialsSection } from '@/components/home/TestimonialsSection';
import { FaqSection } from '@/components/home/FaqSection';
import { FinalCtaSection } from '@/components/home/FinalCtaSection';

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Experience with Multi-Device Preview & Platform Switcher */}
      <HeroSection />

      {/* 2. Interactive Platform Matchmaker Diagnostic Wizard */}
      <PlatformMatchmakerWizard />

      {/* 3. Studio Manifesto & Triple-Platform Craft */}
      <StudioManifestoSection />

      {/* 4. Selected Works / Dynamic Portfolio Exhibition */}
      <FeaturedPortfolioSection />

      {/* 5. Services Bento Grid Architecture */}
      <ServicesOverviewSection />

      {/* 6. Interactive Project Scope & Budget Calculator */}
      <AgencyScopeCalculator />

      {/* 7. Methodology & 5-Step Process */}
      <DevelopmentProcessSection />

      {/* 8. Productized Services (Direct Purchase Marketplace Preview) */}
      <ProductizedServicesPreview />

      {/* 9. Studio Statement */}
      <StudioStatementSection />

      {/* 10. Platform Matrix Comparison */}
      <PlatformComparisonSection />

      {/* 11. Pricing Starting-Point Section */}
      <PricingSection />

      {/* 12. Testimonials Section (Strict verified policy) */}
      <TestimonialsSection />

      {/* 13. FAQ */}
      <FaqSection />

      {/* 14. Final CTA ("HAVE SOMETHING GOOD IN MIND?") */}
      <FinalCtaSection />
    </>
  );
}
