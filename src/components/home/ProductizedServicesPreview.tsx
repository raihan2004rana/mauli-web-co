'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ProductizedService } from '@/lib/types';
import { ArrowUpRight, ShoppingBag, Clock, Sparkles, CheckCircle2 } from 'lucide-react';

export const ProductizedServicesPreview = () => {
  const [services, setServices] = useState<ProductizedService[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchServices() {
      try {
        const res = await fetch('/api/services');
        const data = await res.json();
        if (data.services) {
          // Filter published and direct purchase enabled
          const direct = data.services
            .filter((s: ProductizedService) => s.status === 'published' && s.isDirectPurchaseEnabled)
            .slice(0, 3);
          setServices(direct);
        }
      } catch (err) {
        console.error('Failed to load services preview:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchServices();
  }, []);

  return (
    <section className="py-24 px-5 sm:px-8 lg:px-12 bg-[#FAF8F5] text-[#0D0D0D] border-b border-[#E8E4DA] relative overflow-hidden">
      
      {/* Subtle Sand Texture */}
      <div className="absolute inset-0 bg-cream-grid opacity-40 pointer-events-none" />

      <div className="max-w-[1400px] mx-auto relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-8 border-b border-[#E8E4DA]">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFFFFF] border border-[#E8E4DA] text-[#0D0D0D] text-xs font-mono uppercase tracking-widest shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#0D0D0D]" />
              <span>Direct Checkout &bull; Productized Marketplace</span>
            </div>
            <h2 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#0D0D0D]">
              Curated Packages.{' '}
              <span className="font-serif italic font-normal text-[#666666] lowercase text-5xl sm:text-6xl lg:text-7xl">
                fixed
              </span>{' '}
              pricing.
            </h2>
            <p className="text-[#525252] text-base leading-relaxed">
              Skip lengthy scoping cycles. Browse our ready-to-purchase, predefined website packages with guaranteed delivery schedules, transparent deliverables, and secure online checkout.
            </p>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0D0D0D] hover:bg-[#262626] text-white text-xs font-heading font-bold uppercase tracking-wider transition-all duration-200 shadow-sm self-start md:self-auto group"
          >
            <ShoppingBag className="w-4 h-4 text-neutral-400" />
            <span>Open Public Marketplace</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>

        {/* Productized Services Editorial Cards */}
        {services.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {services.map((service) => {
              const currentPrice = service.salePrice || service.regularPrice;
              const hasDiscount = Boolean(service.salePrice && service.salePrice < service.regularPrice);

              return (
                <div
                  key={service._id || service.id || service.slug}
                  className="bg-[#FFFFFF] rounded-3xl border border-[#E8E4DA] shadow-clean-card hover:shadow-clean-hover hover:border-[#0D0D0D]/30 transition-all duration-300 flex flex-col justify-between overflow-hidden group"
                >
                  <div className="space-y-6">
                    
                    {/* Thumbnail Image */}
                    <Link href={`/services/${service.slug}`} className="block relative aspect-[16/10] overflow-hidden bg-[#FAF8F5]">
                      <Image
                        src={service.thumbnail}
                        alt={service.name}
                        fill
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        sizes="(max-width: 1024px) 100vw, 33vw"
                      />
                      <div className="absolute top-4 left-4 bg-[#FFFFFF]/90 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-mono font-semibold text-[#0D0D0D] tracking-wider border border-[#E8E4DA] shadow-sm">
                        {service.platform}
                      </div>
                      {hasDiscount && (
                        <div className="absolute top-4 right-4 bg-emerald-600 text-white px-2.5 py-1 rounded-full text-[10px] font-mono font-bold shadow-sm">
                          {service.discountPercentage}% OFF
                        </div>
                      )}
                    </Link>

                    {/* Metadata & Headline */}
                    <div className="px-7 space-y-3">
                      <div className="flex items-center justify-between text-xs font-mono text-[#8C8C8C]">
                        <span>{service.category}</span>
                        <span className="flex items-center gap-1 text-[#0D0D0D] font-bold">
                          <Clock className="w-3.5 h-3.5 text-[#0D0D0D]" />
                          <span>{service.deliveryTime}</span>
                        </span>
                      </div>

                      <h3 className="font-heading font-black text-2xl text-[#0D0D0D] group-hover:underline underline-offset-4 transition-colors">
                        <Link href={`/services/${service.slug}`}>
                          {service.name}
                        </Link>
                      </h3>

                      <p className="text-xs text-[#525252] leading-relaxed line-clamp-2">
                        {service.shortDescription}
                      </p>
                    </div>

                    {/* Included Deliverables Preview */}
                    <div className="px-7 pt-4 border-t border-[#E8E4DA] space-y-2">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#8C8C8C] block">
                        Included Deliverables:
                      </span>
                      <ul className="space-y-1.5">
                        {service.features.slice(0, 3).map((feat, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs text-[#525252]">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                            <span className="line-clamp-1">{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>

                  {/* Pricing Bar & Action Button */}
                  <div className="p-7 pt-5 mt-6 border-t border-[#E8E4DA] flex items-center justify-between bg-[#FAF8F5]">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#8C8C8C] block">
                        Fixed Price:
                      </span>
                      <div className="flex items-baseline gap-2">
                        {hasDiscount && (
                          <span className="text-xs text-[#8C8C8C] line-through font-mono">
                            ${service.regularPrice.toLocaleString()}
                          </span>
                        )}
                        <span className="font-heading font-black text-2xl text-[#0D0D0D]">
                          ${currentPrice.toLocaleString()}
                        </span>
                        <span className="text-[10px] font-mono text-[#8C8C8C]">USD</span>
                      </div>
                    </div>

                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0D0D0D] hover:bg-[#262626] text-white text-xs font-heading font-bold uppercase tracking-wider transition-colors"
                    >
                      <span>Purchase</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16 text-[#8C8C8C] font-mono text-sm">
            Loading curated marketplace collection...
          </div>
        )}

      </div>
    </section>
  );
};
