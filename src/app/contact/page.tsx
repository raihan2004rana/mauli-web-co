import React from 'react';
import { Metadata } from 'next';
import { InquiryForm } from '@/components/contact/InquiryForm';
import { Mail, Phone, MapPin, Clock, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Client Acquisition & Project Inquiry',
  description: 'Start your project with MAULI WEB CO. We design and engineer websites across Custom Code, Wix Studio, and Squarespace for clients worldwide.',
};

export default function ContactPage({
  searchParams,
}: {
  searchParams?: { platform?: string };
}) {
  return (
    <div className="pt-28 pb-24 bg-lightBg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-royal/10 text-royal text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Direct Client Acquisition</span>
          </div>
          <h1 className="font-heading font-black text-3xl sm:text-5xl text-navy tracking-tight">
            Let&rsquo;s Build Something Remarkable Together
          </h1>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            Fill in your project specifications below. Our agency directors will review your needs and provide an honest platform roadmap and investment estimate within 24 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Form */}
          <div className="lg:col-span-8">
            <InquiryForm initialPlatform={searchParams?.platform} />
          </div>

          {/* Agency Details Card */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-navy rounded-2xl p-8 text-white space-y-6 shadow-premium">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-sky">
                  Agency Contacts
                </span>
                <h3 className="font-heading font-black text-2xl text-white mt-1">
                  MAULI WEB CO.
                </h3>
                <p className="text-xs text-slate-300 mt-1">
                  International Web Design &bull; Development &bull; Digital Growth
                </p>
              </div>

              <div className="space-y-4 text-sm text-slate-300 border-t border-white/10 pt-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0 text-sky">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">General Inquiries</span>
                    <a href="mailto:contact@mauliweb.co" className="hover:text-white transition-colors">
                      contact@mauliweb.co
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0 text-sky">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Phone</span>
                    <span>+1 (555) 382-9471</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0 text-sky mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Response Time SLA</span>
                    <span>Guaranteed reply within 24 business hours</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0 text-sky mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Headquarters & Reach</span>
                    <span>International Operations serving North America, Europe, UK, and Asia-Pacific</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-sky">
                  Our Agency Guarantee:
                </p>
                <div className="space-y-1.5 text-xs text-slate-300">
                  <p className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-sky shrink-0" />
                    <span>Neutral platform recommendation</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-sky shrink-0" />
                    <span>Fixed-price quote with zero hidden fees</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-sky shrink-0" />
                    <span>100% intellectual property ownership</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
