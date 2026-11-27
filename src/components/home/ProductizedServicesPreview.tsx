'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ProductizedService } from '@/lib/types';
import { ArrowUpRight, ShoppingBag, CheckCircle2, Clock, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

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
    <section className="py-28 lg:py-36 bg-warm text-ink border-b border-softGrey/30 relative">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 space-y-20">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-8 border-b border-softGrey/30">
          <div className="space-y-4 max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-widest text-royal font-bold block">
              06 / PRODUCTIZED SERVICES &bull; DIRECT CHECKOUT
            </span>
            <h2 className="font-heading font-black text-4xl sm:text-6xl tracking-tightest uppercase text-ink">
              Curated Packages.{' '}
              <span className="font-serif italic font-normal text-royal lowercase tracking-normal text-5xl sm:text-7xl">
                fixed
              </span>{' '}
              pricing.
            </h2>
            <p className="text-softGrey-dark text-sm sm:text-base leading-relaxed">
              Skip lengthy scoping cycles. Browse our ready-to-purchase, predefined website packages with guaranteed delivery schedules, transparent deliverables, and secure online checkout.
            </p>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-sm bg-royal hover:bg-royal-hover text-white text-xs font-heading font-black uppercase tracking-wider transition-all duration-300 self-start md:self-auto group shadow-glow-royal"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Open Public Marketplace</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>

        {/* Productized Services Editorial Cards */}
        {services.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => {
              const currentPrice = service.salePrice || service.regularPrice;
              const hasDiscount = Boolean(service.salePrice && service.salePrice < service.regularPrice);

              return (
                <div
                  key={service._id || service.id || service.slug}
                  className="bg-white rounded-sm border border-softGrey/40 shadow-sm hover:shadow-editorial hover:border-royal/50 transition-all duration-300 flex flex-col justify-between overflow-hidden group"
                >
                  <div className="space-y-6">
                    
                    {/* Thumbnail Image */}
                    <Link href={`/services/${service.slug}`} className="block relative aspect-[16/10] overflow-hidden bg-neutral-100">
                      <Image
                        src={service.thumbnail}
                        alt={service.name}
                        fill
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        sizes="(max-width: 1024px) 100vw, 33vw"
                      />
                      <div className="absolute top-3 left-3 bg-ink/80 backdrop-blur-md px-2.5 py-1 rounded-sm text-[10px] font-mono uppercase text-white tracking-wider border border-white/10">
                        {service.platform}
                      </div>
                      {hasDiscount && (
                        <div className="absolute top-3 right-3 bg-rose-600 text-white px-2 py-0.5 rounded-sm text-[10px] font-mono font-bold">
                          {service.discountPercentage}% OFF
                        </div>
                      )}
                    </Link>

                    {/* Metadata & Headline */}
                    <div className="px-6 space-y-3">
                      <div className="flex items-center justify-between text-xs font-mono text-softGrey-dark">
                        <span>{service.category}</span>
                        <span className="flex items-center gap-1 text-royal font-bold">
                          <Clock className="w-3 h-3" />
                          <span>{service.deliveryTime}</span>
                        </span>
                      </div>

                      <h3 className="font-heading font-black text-xl text-ink group-hover:text-royal transition-colors">
                        <Link href={`/services/${service.slug}`}>
                          {service.name}
                        </Link>
                      </h3>

                      <p className="text-xs text-ink/70 leading-relaxed line-clamp-2">
                        {service.shortDescription}
                      </p>
                    </div>

                    {/* Included Deliverables Preview */}
                    <div className="px-6 pt-3 border-t border-softGrey/20 space-y-2">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-softGrey-dark block">
                        Included Deliverables:
                      </span>
                      <ul className="space-y-1.5">
                        {service.features.slice(0, 3).map((feat, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs text-ink/80">
                            <span className="w-1.5 h-1.5 rounded-full bg-royal mt-1.5 shrink-0" />
                            <span className="line-clamp-1">{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>

                  {/* Pricing Bar & Action Button */}
                  <div className="p-6 pt-6 mt-6 border-t border-softGrey/30 flex items-center justify-between bg-warm/30">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-softGrey-dark block">
                        Fixed Price:
                      </span>
                      <div className="flex items-baseline gap-2">
                        {hasDiscount && (
                          <span className="text-xs text-softGrey-dark line-through font-mono">
                            ${service.regularPrice.toLocaleString()}
                          </span>
                        )}
                        <span className="font-heading font-black text-2xl text-ink">
                          ${currentPrice.toLocaleString()}
                        </span>
                        <span className="text-[10px] font-mono text-softGrey-dark">USD</span>
                      </div>
                    </div>

                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-sm bg-ink hover:bg-royal text-white text-xs font-heading font-bold uppercase tracking-wider transition-colors"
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
          <div className="text-center py-16 text-softGrey font-mono text-sm">
            Loading curated marketplace collection...
          </div>
        )}

      </div>
    </section>
  );
};
