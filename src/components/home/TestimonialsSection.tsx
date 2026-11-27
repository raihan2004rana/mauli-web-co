'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Testimonial } from '@/lib/types';
import { ShieldCheck, CheckCircle2, Lock, MessageSquare } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';

export const TestimonialsSection = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadTestimonials() {
      try {
        const res = await fetch('/api/testimonials');
        if (res.ok) {
          const data = await res.json();
          if (data.testimonials && data.testimonials.length > 0) {
            setTestimonials(data.testimonials.filter((t: Testimonial) => t.isPublished && t.verified));
          }
        }
      } catch (err) {
        // Fallback gracefully
      } finally {
        setLoading(false);
      }
    }
    loadTestimonials();
  }, []);

  return (
    <section className="py-24 bg-lightBg border-b border-surfaceBorder/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Integrity & Verification</span>
          </div>
          <h2 className="font-heading font-black text-3xl sm:text-4xl text-navy tracking-tight">
            Client Testimonials & Trust Policy
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            We adhere to strict ethical standards. Mauli Web Co. only publishes verified testimonials from genuine completed client engagements — no synthetic quotes or fabricated results.
          </p>
        </div>

        {/* If verified testimonials exist, display them */}
        {testimonials.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-8 border border-surfaceBorder shadow-card flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Badge platform={item.platformUsed} size="sm" />
                    <span className="flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                      <span>Verified Client</span>
                    </span>
                  </div>

                  <p className="text-slate-700 text-sm leading-relaxed italic">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-navy text-white flex items-center justify-center font-bold text-sm">
                    {item.clientName.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-sm text-navy">{item.clientName}</h4>
                    <p className="text-xs text-slate-500">{item.clientRole}, {item.companyName}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Honest Agency Verification Notice */
          <div className="max-w-2xl mx-auto bg-white rounded-2xl p-8 sm:p-10 border border-slate-200 shadow-card text-center space-y-5">
            <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center mx-auto text-navy">
              <Lock className="w-7 h-7 text-royal" />
            </div>

            <div className="space-y-2">
              <h3 className="font-heading font-black text-xl text-navy">
                Strict Verified-Only Policy
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                As a matter of international compliance and agency ethics, Mauli Web Co. does not display placeholder or unverified client reviews on public pages. Testimonials are added to our showcase only after clients formally review and sign off upon post-launch verification.
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-center gap-4 text-xs text-slate-500">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Client Privacy Protected</span>
              </span>
              <span className="hidden sm:inline">&bull;</span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Formal Sign-Off Required</span>
              </span>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
