'use client';

import React, { useEffect, useState } from 'react';
import { Testimonial } from '@/lib/types';
import { ShieldCheck, MessageSquare } from 'lucide-react';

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
    <section className="py-24 bg-warm text-ink border-b border-softGrey/30">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 space-y-12">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-softGrey/30">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-widest text-royal font-bold block">
              Integrity &bull; Verified Client Feedback
            </span>
            <h2 className="font-heading font-black text-3xl sm:text-4xl text-ink tracking-tight uppercase">
              Client Testimonials & Review Policy
            </h2>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono text-softGrey-dark">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Strict Zero-Fabrication Policy</span>
          </div>
        </div>

        {/* Testimonials Content */}
        {testimonials.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div
                key={t._id || t.id}
                className="p-8 rounded-sm bg-white border border-softGrey/40 shadow-sm space-y-4"
              >
                <p className="text-sm text-ink/80 leading-relaxed italic font-serif">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="pt-4 border-t border-softGrey/20">
                  <span className="font-heading font-black text-sm text-ink block">{t.clientName}</span>
                  <span className="text-xs text-softGrey-dark font-mono block">{t.clientRole}, {t.companyName}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 rounded-sm bg-white/60 border border-softGrey/30 max-w-2xl space-y-3">
            <span className="text-xs font-mono uppercase tracking-wider text-royal font-bold">
              [ Authentic Endorsement Protocol ]
            </span>
            <p className="text-xs text-ink/80 leading-relaxed font-normal">
              In accordance with our strict creative ethics, Mauli Web Co. only publishes verified testimonials from genuine completed client contracts. As verified reviews are submitted and approved, they will appear dynamically in this section.
            </p>
          </div>
        )}

      </div>
    </section>
  );
};
