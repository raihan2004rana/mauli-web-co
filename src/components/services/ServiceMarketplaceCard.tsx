'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ProductizedService } from '@/lib/types';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import {
  ArrowRight,
  Clock,
  Layers,
  Sparkles,
  CheckCircle2,
  Zap,
  ShoppingBag,
  Tag,
} from 'lucide-react';

interface ServiceMarketplaceCardProps {
  service: ProductizedService;
}

export const ServiceMarketplaceCard: React.FC<ServiceMarketplaceCardProps> = ({ service }) => {
  const displayPrice = service.salePrice || service.regularPrice;
  const hasDiscount = Boolean(service.salePrice && service.salePrice < service.regularPrice);

  return (
    <div className="group bg-white rounded-2xl border border-surfaceBorder overflow-hidden shadow-card hover:shadow-premium-hover transition-all duration-300 flex flex-col justify-between">
      <div>
        {/* Thumbnail Image Container */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
          <Image
            src={service.thumbnail}
            alt={service.name}
            fill
            className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />

          {/* Badges */}
          <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-2 z-10">
            <Badge platform={service.platform} size="md" className="shadow-sm" />
            <span className="bg-navy/80 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              {service.category}
            </span>
          </div>

          {hasDiscount && service.discountPercentage && (
            <div className="absolute top-3.5 right-3.5 bg-rose-600 text-white text-[11px] font-extrabold px-2.5 py-0.5 rounded-full shadow-md flex items-center gap-1">
              <Tag className="w-3 h-3" />
              <span>{service.discountPercentage}% OFF</span>
            </div>
          )}
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-4">
          <div>
            <h3 className="font-heading font-black text-xl text-navy group-hover:text-royal transition-colors leading-snug">
              <Link href={`/services/${service.slug}`}>{service.name}</Link>
            </h3>
            <p className="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed">
              {service.shortDescription}
            </p>
          </div>

          {/* Scope and Turnaround Meta */}
          <div className="flex items-center gap-4 text-xs text-slate-500 pt-1 pb-2 border-b border-slate-100 font-medium">
            <span className="flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-royal" />
              <span>{service.scopePages}</span>
            </span>
            <span>&bull;</span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-royal" />
              <span>{service.deliveryTime}</span>
            </span>
          </div>

          {/* Included Deliverables preview */}
          <div className="space-y-1.5">
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">
              Core Package Includes:
            </span>
            <ul className="space-y-1">
              {service.features.slice(0, 3).map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-slate-600 truncate">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="truncate">{feat}</span>
                </li>
              ))}
              {service.features.length > 3 && (
                <li className="text-[11px] text-royal font-semibold pt-0.5">
                  + {service.features.length - 3} more deliverables
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>

      {/* Pricing & Purchase CTA Footer */}
      <div className="p-6 pt-3 border-t border-slate-100/80 bg-slate-50/50 flex items-center justify-between gap-4">
        <div>
          <span className="text-[10px] text-slate-400 uppercase font-semibold block">
            {service.packages && service.packages.length > 1 ? 'Starting from' : 'Package Total'}
          </span>
          <div className="flex items-baseline gap-1.5">
            {hasDiscount && (
              <span className="text-xs text-slate-400 line-through">
                ${service.regularPrice.toLocaleString()}
              </span>
            )}
            <span className="font-heading font-black text-2xl text-navy">
              ${displayPrice.toLocaleString()}
            </span>
            <span className="text-[10px] text-slate-500 font-bold">USD</span>
          </div>
        </div>

        <Button
          href={`/services/${service.slug}`}
          variant="primary"
          size="sm"
          className="shadow-sm"
        >
          <span>Purchase / Configure</span>
          <ArrowRight className="w-3.5 h-3.5 ml-1" />
        </Button>
      </div>
    </div>
  );
};
