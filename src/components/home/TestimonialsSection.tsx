'use client';

import React, { useEffect, useState } from 'react';
import { Testimonial } from '@/lib/types';
import { ShieldCheck, MessageSquare, Star } from 'lucide-react';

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
    <section className="py-24 px-5 sm:px-8 lg:px-12 bg-[#FAF8F5] text-[#0D0D0D] border-b border-[#E8E4DA]">
      <div className="max-w-[1400px] mx-auto space-y-12">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#E8E4DA]">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-widest text-[#8C8C8C] block">
              Integrity &bull; Verified Client Feedback
            </span>
            <h2 className="font-heading font-black text-3xl sm:text-4xl text-[#0D0D0D] tracking-tight">
              Client Testimonials &amp; Review Policy
            </h2>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#525252] px-3.5 py-1.5 rounded-full bg-white border border-[#E8E4DA] shadow-sm">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Strict Zero-Fabrication Policy</span>
          </div>
        </div>

        {/* Testimonials Content */}
        {testimonials.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t._id || t.id}
                className="p-8 rounded-3xl bg-[#FFFFFF] border border-[#E8E4DA] shadow-clean-card space-y-5 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-500" />
                    ))}
                  </div>
                  <p className="text-sm text-[#0D0D0D] leading-relaxed italic font-serif text-lg">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E8E4DA] flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-[#0D0D0D] block">{t.clientName}</span>
                    <span className="text-[#666666]">{t.clientRole}, {t.companyName}</span>
                  </div>
                  <span className="font-mono text-[10px] text-emerald-700 font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200">
                    Verified
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-10 rounded-3xl bg-[#FFFFFF] border border-[#E8E4DA] text-center space-y-4 max-w-xl mx-auto shadow-clean-card">
            <div className="w-12 h-12 rounded-full bg-[#FAF8F5] border border-[#E8E4DA] flex items-center justify-center mx-auto text-[#0D0D0D]">
              <MessageSquare className="w-5 h-5" />
            </div>
            <h4 className="font-heading font-bold text-lg text-[#0D0D0D]">
              Strict Verified Testimonials Policy
            </h4>
            <p className="text-xs text-[#666666] leading-relaxed">
              We never fabricate artificial client reviews or stock photos. Verified client testimonials are published following formal client authorization.
            </p>
          </div>
        )}

      </div>
    </section>
  );
};
