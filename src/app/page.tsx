import { HeroSection } from '@/components/home/HeroSection';
import { StudioManifestoSection } from '@/components/home/StudioManifestoSection';
import { FeaturedPortfolioSection } from '@/components/home/FeaturedPortfolioSection';
import { ServicesOverviewSection } from '@/components/home/ServicesOverviewSection';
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
      {/* Section B: Hero Experience */}
      <HeroSection />

      {/* Section D: Studio Manifesto & Philosophy */}
      <StudioManifestoSection />

      {/* Section C: Selected Works (Digital Exhibition) */}
      <FeaturedPortfolioSection />

      {/* Section E: Services & Three Platforms */}
      <ServicesOverviewSection />

      {/* Section F: Methodology & Process */}
      <DevelopmentProcessSection />

      {/* Section G: Productized Services (Direct Purchase Marketplace Preview) */}
      <ProductizedServicesPreview />

      {/* Section H: Studio Statement */}
      <StudioStatementSection />

      {/* Section 8: Platform Matrix Comparison */}
      <PlatformComparisonSection />

      {/* Section 9: Pricing Starting-Point Section */}
      <PricingSection />

      {/* Section 10: Testimonials Section (Strict verified policy) */}
      <TestimonialsSection />

      {/* Section 11: FAQ */}
      <FaqSection />

      {/* Section I: Final CTA ("HAVE SOMETHING GOOD IN MIND?") */}
      <FinalCtaSection />
    </>
  );
}
