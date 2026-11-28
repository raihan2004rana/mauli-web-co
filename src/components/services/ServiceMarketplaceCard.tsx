'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ProductizedService } from '@/lib/types';
import { Badge } from '@/components/ui/Badge';
import {
  ArrowRight,
  Clock,
  CheckCircle2,
  Tag,
  ArrowUpRight,
} from 'lucide-react';

interface ServiceMarketplaceCardProps {
  service: ProductizedService;
}

export const ServiceMarketplaceCard: React.FC<ServiceMarketplaceCardProps> = ({ service }) => {
  const displayPrice = service.salePrice || service.regularPrice;
  const hasDiscount = Boolean(service.salePrice && service.salePrice < service.regularPrice);

  return (
    <div className="group bg-[#FFFFFF] rounded-3xl border border-[#E8E4DA] overflow-hidden shadow-clean-card hover:shadow-clean-hover hover:border-[#0D0D0D]/30 transition-all duration-300 flex flex-col justify-between">
      <div>
        {/* Thumbnail Image Container */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#FAF8F5]">
          <Image
            src={service.thumbnail}
            alt={service.name}
            fill
            className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />

          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-wrap gap-2 z-10">
            <Badge platform={service.platform} size="md" className="shadow-sm" />
            <span className="bg-[#FFFFFF]/90 backdrop-blur-md text-[#0D0D0D] border border-[#E8E4DA] text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-sm">
              {service.category}
            </span>
          </div>

          {hasDiscount && service.discountPercentage && (
            <div className="absolute top-4 right-4 bg-emerald-600 text-white text-[11px] font-extrabold px-3 py-1 rounded-full shadow-md flex items-center gap-1">
              <Tag className="w-3 h-3" />
              <span>{service.discountPercentage}% OFF</span>
            </div>
          )}
        </div>

        {/* Content Body */}
        <div className="p-7 space-y-4">
          <div>
            <h3 className="font-heading font-black text-xl text-[#0D0D0D] group-hover:underline underline-offset-4 transition-colors leading-snug">
              <Link href={`/services/${service.slug}`}>
                {service.name}
              </Link>
            </h3>
            <p className="mt-2 text-xs text-[#525252] leading-relaxed line-clamp-2">
              {service.shortDescription}
            </p>
          </div>

          {/* Highlights */}
          <div className="space-y-2 pt-2 border-t border-[#E8E4DA]">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#8C8C8C] block">
              Included Deliverables:
            </span>
            <ul className="space-y-1.5">
              {service.features.slice(0, 3).map((feature, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-[#525252]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="line-clamp-1">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Pricing & Footer Actions */}
      <div className="p-7 pt-4 border-t border-[#E8E4DA] bg-[#FAF8F5]">
        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="text-[10px] font-mono text-[#8C8C8C] uppercase block">
              Fixed Investment
            </span>
            <div className="flex items-baseline gap-2">
              {hasDiscount && (
                <span className="text-xs text-[#8C8C8C] line-through font-mono">
                  ${service.regularPrice.toLocaleString()}
                </span>
              )}
              <span className="text-2xl font-black text-[#0D0D0D] tracking-tight">
                ${displayPrice.toLocaleString()}
              </span>
              <span className="text-[11px] font-mono text-[#8C8C8C]">USD</span>
            </div>
          </div>

          <div className="text-right">
            <span className="text-[10px] font-mono text-[#8C8C8C] uppercase block">
              Timeline
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0D0D0D]">
              <Clock className="w-3 h-3 text-[#0D0D0D]" />
              <span>{service.deliveryTime}</span>
            </span>
          </div>
        </div>

        <div className="flex gap-2">
          <Link
            href={`/services/${service.slug}`}
            className="flex-1 py-3 px-4 rounded-full bg-[#0D0D0D] hover:bg-[#262626] text-white font-bold text-xs uppercase tracking-wider text-center transition-colors flex items-center justify-center gap-1.5 shadow-sm"
          >
            <span>Purchase Package</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};
