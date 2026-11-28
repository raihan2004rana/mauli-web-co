import React from 'react';
import { Metadata } from 'next';
import { InquiryForm } from '@/components/contact/InquiryForm';
import { PlatformScheduleCalendar } from '@/components/platform/PlatformScheduleCalendar';
import { Mail, ShieldCheck, CheckCircle2 } from 'lucide-react';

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
    <div className="pt-32 pb-24 bg-[#FAF8F5] text-[#0D0D0D] min-h-screen">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFFFFF] border border-[#E8E4DA] text-[#0D0D0D] text-xs font-mono uppercase tracking-widest shadow-sm">
            <ShieldCheck className="w-3.5 h-3.5 text-[#0D0D0D]" />
            <span>Direct Client Acquisition</span>
          </div>
          <h1 className="font-heading font-black text-4xl sm:text-6xl text-[#0D0D0D] tracking-tight">
            Let&rsquo;s Build Something Remarkable Together
          </h1>
          <p className="text-[#525252] text-base sm:text-lg leading-relaxed">
            Fill in your project specifications below. Our agency directors will review your needs and provide an objective platform roadmap and investment estimate within 24 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Form */}
          <div className="lg:col-span-8 bg-[#FFFFFF] border border-[#E8E4DA] rounded-3xl p-8 sm:p-10 shadow-clean-card">
            <InquiryForm initialPlatform={searchParams?.platform} />
          </div>

          {/* Agency Details Card */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-[#0D0D0D] rounded-3xl p-8 text-white space-y-6 shadow-xl border border-white/10">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-neutral-400">
                  Agency Contacts
                </span>
                <h3 className="font-heading font-black text-2xl text-white mt-1">
                  MAULI WEB CO.
                </h3>
                <p className="text-xs text-neutral-400 mt-1">
                  Web Design &bull; Development &bull; Digital Growth
                </p>
              </div>

              <div className="space-y-4 text-sm text-neutral-300 border-t border-white/10 pt-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0 text-white">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase text-neutral-400 block">Direct Inquiries</span>
                    <a href="mailto:hello@mauliweb.co" className="text-white hover:underline font-semibold">
                      hello@mauliweb.co
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 space-y-2">
                <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-400 block">
                  Studio Guarantees:
                </span>
                <ul className="space-y-2 text-xs text-neutral-300">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Response within 24 business hours</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Vendor-neutral architecture roadmap</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>100% intellectual property sovereignty</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-[#FFFFFF] rounded-3xl p-6 border border-[#E8E4DA] shadow-clean-card text-xs text-[#666666] space-y-2">
              <span className="font-bold text-[#0D0D0D] block uppercase font-mono">&bull; Direct Purchasing Available</span>
              <p>
                Want to bypass the inquiry process? Purchase our predefined website packages directly from the marketplace with fixed turnaround schedules.
              </p>
            </div>
          </div>

        </div>

        {/* Interactive Consultation Scheduler (Reference Cal.com / Lighthouse UI) */}
        <div className="mt-20 pt-16 border-t border-[#E8E4DA] space-y-8">
          <div className="text-center space-y-2">
            <span className="text-sm sm:text-base font-medium text-[#777777] block tracking-wide">
              Free consultation
            </span>
            <h2 className="text-3xl sm:text-5xl font-heading font-black tracking-tight text-[#0D0D0D]">
              Let&apos;s have a chat about your project
            </h2>
            <p className="text-xs sm:text-sm text-[#777777] max-w-lg mx-auto">
              Prefer an interactive video call over email? Choose an available slot below to schedule a 20-minute Google Meet discovery session with our technical team.
            </p>
          </div>

          <PlatformScheduleCalendar platformName="Agency" />
        </div>

      </div>
    </div>
  );
}
