import { HeroSection } from '@/components/home/HeroSection';
import { TrustedTechSection } from '@/components/home/TrustedTechSection';
import { ServicesOverviewSection } from '@/components/home/ServicesOverviewSection';
import { FeaturedPortfolioSection } from '@/components/home/FeaturedPortfolioSection';
import { WhyChooseUsSection } from '@/components/home/WhyChooseUsSection';
import { DevelopmentProcessSection } from '@/components/home/DevelopmentProcessSection';
import { PlatformComparisonSection } from '@/components/home/PlatformComparisonSection';
import { PricingSection } from '@/components/home/PricingSection';
import { TestimonialsSection } from '@/components/home/TestimonialsSection';
import { FaqSection } from '@/components/home/FaqSection';
import { FinalCtaSection } from '@/components/home/FinalCtaSection';

export default function HomePage() {
  return (
    <>
      {/* 1 & 2. Hero Section with Inquiry CTAs */}
      <HeroSection />

      {/* 3. Trusted Technology / Platform Section */}
      <TrustedTechSection />

      {/* 4. Services Overview */}
      <ServicesOverviewSection />

      {/* 5. Featured Portfolio Projects */}
      <FeaturedPortfolioSection />

      {/* 6. Why Choose Mauli Web Co. */}
      <WhyChooseUsSection />

      {/* 7. Our Development Process */}
      <DevelopmentProcessSection />

      {/* 8. Platform Comparison: Custom vs Wix vs Squarespace */}
      <PlatformComparisonSection />

      {/* 9. Pricing Starting-Point Section */}
      <PricingSection />

      {/* 10. Testimonials Section (Strict verified policy) */}
      <TestimonialsSection />

      {/* 11. FAQ */}
      <FaqSection />

      {/* 12. Strong Final CTA */}
      <FinalCtaSection />
    </>
  );
}
