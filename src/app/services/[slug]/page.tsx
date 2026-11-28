import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { getCollection } from '@/lib/db';
import { ensureDbSeeded } from '@/lib/seed';
import { ProductizedService } from '@/lib/types';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ServicePurchaseFlow } from '@/components/services/ServicePurchaseFlow';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Layers,
  Sparkles,
  HelpCircle,
  ShieldCheck,
  ArrowRight,
  ShoppingBag,
} from 'lucide-react';

interface ServicePageProps {
  params: { slug: string };
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  await ensureDbSeeded();
  const servicesCol = await getCollection('services');
  const service = (await servicesCol.findOne({
    slug: params.slug,
  })) as ProductizedService | null;

  if (!service) {
    return {
      title: 'Service Not Found | MAULI WEB CO.',
    };
  }

  return {
    title: `${service.name} — Direct Online Purchase | MAULI WEB CO.`,
    description: service.shortDescription,
    openGraph: {
      title: `${service.name} | MAULI WEB CO.`,
      description: service.shortDescription,
      images: [service.thumbnail],
    },
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  await ensureDbSeeded();
  const servicesCol = await getCollection('services');
  const service = (await servicesCol.findOne({
    slug: params.slug,
  })) as ProductizedService | null;

  if (!service) {
    notFound();
  }

  // Related services
  const relatedServices: ProductizedService[] = await servicesCol.find(
    {
      slug: { $ne: service.slug },
      status: 'published',
    },
    { limit: 2 }
  );

  return (
    <div className="pt-32 pb-24 bg-[#FAF9F6] min-h-screen text-[#151515]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Navigation Breadcrumb */}
        <div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#666666] hover:text-[#151515] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Services Marketplace</span>
          </Link>
        </div>

        {/* Hero Service Presentation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Service Overview & Highlights */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge platform={service.platform} size="md" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#666666] bg-white px-3 py-1 rounded-full border border-[#E8E1D5]">
                {service.category}
              </span>
              {service.salePrice && service.salePrice < service.regularPrice && (
                <span className="text-xs font-bold text-[#151515] bg-[#FFD84D] px-2.5 py-1 rounded-full">
                  {service.discountPercentage}% Discount Active
                </span>
              )}
            </div>

            <h1 className="font-heading font-black text-3xl sm:text-5xl text-[#151515] tracking-tight leading-[1.1]">
              {service.name}
            </h1>

            <p className="text-base sm:text-lg text-[#525252] leading-relaxed font-normal">
              {service.shortDescription}
            </p>

            <div className="grid grid-cols-3 gap-4 p-5 rounded-2xl bg-white border border-[#E8E1D5] shadow-sm text-xs">
              <div>
                <span className="text-[#8C8C8C] block font-bold uppercase tracking-wider text-[10px]">Turnaround</span>
                <span className="font-bold text-[#151515] text-sm mt-0.5 block">{service.deliveryTime}</span>
              </div>
              <div>
                <span className="text-[#8C8C8C] block font-bold uppercase tracking-wider text-[10px]">Revisions</span>
                <span className="font-bold text-[#151515] text-sm mt-0.5 block">{service.revisions}</span>
              </div>
              <div>
                <span className="text-[#8C8C8C] block font-bold uppercase tracking-wider text-[10px]">Starting At</span>
                <span className="font-heading font-black text-[#151515] text-base mt-0.5 block">
                  ${(service.salePrice || service.regularPrice).toLocaleString()} USD
                </span>
              </div>
            </div>

            <div className="pt-2">
              <a
                href="#purchase-flow"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#FFD84D] hover:bg-[#ffe066] text-[#151515] font-bold text-sm shadow-sm transition-all"
              >
                <span>Select Package & Purchase</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right: Large Visual Preview */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[16/11] rounded-3xl overflow-hidden border border-[#E8E1D5] shadow-clean-card bg-[#F5F0E8]">
              <Image
                src={service.thumbnail}
                alt={service.name}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </div>

        </div>

        {/* Complete Description & Deliverables Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pt-6 border-t border-[#E8E1D5]">
          
          <div className="lg:col-span-8 space-y-8">
            <div className="bg-white rounded-3xl p-8 border border-[#E8E1D5] shadow-clean-card space-y-4">
              <h2 className="font-heading font-black text-2xl text-[#151515]">
                Complete Service Description
              </h2>
              <div className="text-[#404040] text-sm sm:text-base leading-relaxed space-y-3 whitespace-pre-line">
                {service.detailedDescription}
              </div>
            </div>

            {/* Core Features */}
            <div className="bg-white rounded-3xl p-8 border border-[#E8E1D5] shadow-clean-card space-y-4">
              <h3 className="font-heading font-black text-xl text-[#151515]">
                Standard Included Features & Deliverables
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {service.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#404040]">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Customer Requirements */}
            {service.customerRequirements && service.customerRequirements.length > 0 && (
              <div className="bg-white rounded-3xl p-8 border border-[#E8E1D5] shadow-clean-card space-y-4">
                <h3 className="font-heading font-black text-xl text-[#151515]">
                  What We Require From You
                </h3>
                <p className="text-xs text-[#666666]">
                  To ensure our senior team can hit your target delivery timeline, please prepare the following assets:
                </p>
                <div className="space-y-2">
                  {service.customerRequirements.map((req, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#404040] p-3 rounded-xl bg-[#FAF9F6] border border-[#E8E1D5]">
                      <span className="w-5 h-5 rounded-full bg-[#151515] text-[#FFD84D] font-bold text-xs flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <span>{req}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* FAQs */}
            {service.faqs && service.faqs.length > 0 && (
              <div className="bg-white rounded-3xl p-8 border border-[#E8E1D5] shadow-clean-card space-y-4">
                <h3 className="font-heading font-black text-xl text-[#151515]">
                  Frequently Asked Questions
                </h3>
                <div className="space-y-3">
                  {service.faqs.map((faq, idx) => (
                    <div key={idx} className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#E8E1D5] space-y-1">
                      <h4 className="font-heading font-bold text-sm text-[#151515]">{faq.q}</h4>
                      <p className="text-xs text-[#525252] leading-relaxed">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar: Agency Guarantees & Custom Project Link */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-[#151515] rounded-3xl p-7 text-white space-y-5 shadow-black-card border border-[#242424]">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#FFD84D] block">
                  Mauli Web Co. Standards
                </span>
                <h4 className="font-heading font-black text-xl text-white mt-1">
                  100% Client Confidence
                </h4>
              </div>

              <div className="space-y-3 text-xs text-neutral-300">
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#FFD84D] shrink-0 mt-0.5" />
                  <span><strong>100% IP Ownership:</strong> Complete code and platform admin rights transferred upon launch.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#FFD84D] shrink-0 mt-0.5" />
                  <span><strong>Senior Execution:</strong> Designed and verified by senior international architects.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#FFD84D] shrink-0 mt-0.5" />
                  <span><strong>Fixed Investment:</strong> Zero unexpected developer invoices or hidden fees.</span>
                </div>
              </div>
            </div>

            {/* Path 1: Custom Proposal Link */}
            <div className="bg-white rounded-3xl p-6 border border-[#E8E1D5] shadow-clean-card space-y-3">
              <span className="text-xs font-bold text-[#151515] uppercase tracking-wider">
                Need a Custom Quote?
              </span>
              <p className="text-xs text-[#666666] leading-relaxed">
                If your requirements exceed our standard service packages, our senior architects can review your custom scope.
              </p>
              <Link
                href="/contact"
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full border border-[#151515] text-[#151515] font-bold text-xs hover:bg-[#151515] hover:text-white transition-colors"
              >
                <span>Request Custom Quotation &rarr;</span>
              </Link>
            </div>
          </div>

        </div>

        {/* 3-Step Interactive Purchase Flow */}
        <div className="pt-8">
          <div className="mb-4">
            <span className="text-xs font-bold text-[#151515] uppercase tracking-wider block">Direct Purchase Checkout</span>
            <h2 className="font-heading font-black text-2xl text-[#151515]">Direct Purchase & Project Onboarding</h2>
          </div>
          <ServicePurchaseFlow service={service} />
        </div>

      </div>
    </div>
  );
}
