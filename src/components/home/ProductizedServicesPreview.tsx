'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ProductizedService } from '@/lib/types';
import { ShoppingBag, ArrowUpRight, Clock, CheckCircle2, Sparkles, Tag } from 'lucide-react';

export const ProductizedServicesPreview = () => {
  const [services, setServices] = useState<ProductizedService[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchServices() {
      try {
        const res = await fetch('/api/services');
        const data = await res.json();
        if (data.services) {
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
    <section className="py-24 sm:py-32 bg-[#FAF9F6] text-deepBlack relative overflow-hidden border-b border-[#E8E1D5]">
      
      {/* Texture */}
      <div className="absolute inset-0 bg-subtle-grid opacity-50 pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10 space-y-16">
        
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E8E1D5]">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E8E1D5] text-deepBlack text-xs font-mono uppercase tracking-widest shadow-sm">
              <ShoppingBag className="w-3.5 h-3.5 text-royalBlue" />
              <span>Direct Purchasing &bull; Marketplace</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-deepBlack uppercase">
              Predefined packages.{' '}
              <span className="font-serif italic font-normal text-royalBlue lowercase text-5xl sm:text-7xl">
                fixed
              </span>{' '}
              pricing.
            </h2>
            <p className="text-[#555555] text-sm sm:text-base leading-relaxed">
              Skip custom proposals. Purchase turnkey website packages directly with guaranteed timelines and secure Stripe checkout.
            </p>
          </div>

          <Link
            href="/services"
            className="btn-black px-7 py-3.5 text-xs font-extrabold uppercase tracking-wider self-start lg:self-auto"
          >
            <span>Open Marketplace</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Productized Cards Grid */}
        {services.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {services.map((service) => {
              const currentPrice = service.salePrice || service.regularPrice;
              const hasDiscount = Boolean(service.salePrice && service.salePrice < service.regularPrice);

              return (
                <div
                  key={service._id || service.id || service.slug}
                  className="bg-white rounded-3xl border border-[#E8E1D5] shadow-clean-card hover:shadow-clean-hover transition-all duration-300 flex flex-col justify-between overflow-hidden group card-lift"
                >
                  <div>
                    {/* Thumbnail */}
                    <Link href={`/services/${service.slug}`} className="block relative aspect-[16/10] overflow-hidden bg-neutral-100">
                      <Image
                        src={service.thumbnail}
                        alt={service.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                        sizes="(max-width: 1024px) 100vw, 33vw"
                      />
                      <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-bold text-deepBlack tracking-wide shadow-sm">
                        {service.platform}
                      </div>
                      {hasDiscount && (
                        <div className="absolute top-4 right-4 bg-vibrantYellow text-deepBlack px-2.5 py-1 rounded-full text-[10px] font-mono font-extrabold shadow-sm flex items-center gap-1">
                          <Tag className="w-3 h-3" />
                          <span>{service.discountPercentage}% OFF</span>
                        </div>
                      )}
                    </Link>

                    {/* Metadata & Headline */}
                    <div className="p-7 space-y-4">
                      <div className="flex items-center justify-between text-xs font-mono text-[#888888]">
                        <span>{service.category}</span>
                        <span className="flex items-center gap-1 text-deepBlack font-bold">
                          <Clock className="w-3.5 h-3.5 text-royalBlue" />
                          <span>{service.deliveryTime}</span>
                        </span>
                      </div>

                      <h3 className="font-heading font-black text-xl text-deepBlack group-hover:text-royalBlue transition-colors leading-snug">
                        <Link href={`/services/${service.slug}`}>
                          {service.name}
                        </Link>
                      </h3>

                      <p className="text-xs text-[#555555] leading-relaxed line-clamp-2">
                        {service.shortDescription}
                      </p>

                      {/* Deliverables snippet */}
                      <div className="pt-3 border-t border-[#E8E1D5] space-y-1.5 text-xs text-[#555555]">
                        {service.features.slice(0, 3).map((feat, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            <span className="line-clamp-1">{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Pricing Bar & Action */}
                  <div className="p-7 pt-4 border-t border-[#E8E1D5] bg-[#F5F0E8] flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-mono uppercase text-[#888888] block">
                        Fixed Rate
                      </span>
                      <div className="flex items-baseline gap-2">
                        {hasDiscount && (
                          <span className="text-xs text-[#888888] line-through font-mono">
                            ${service.regularPrice.toLocaleString()}
                          </span>
                        )}
                        <span className="font-heading font-black text-2xl text-deepBlack">
                          ${currentPrice.toLocaleString()}
                        </span>
                        <span className="text-[10px] font-mono text-[#888888]">USD</span>
                      </div>
                    </div>

                    <Link
                      href={`/services/${service.slug}`}
                      className="btn-yellow px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider"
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
          <div className="text-center py-16 text-[#888888] font-mono text-xs">
            Loading curated marketplace packages...
          </div>
        )}

      </div>
    </section>
  );
};
