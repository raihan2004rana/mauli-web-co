import React from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'Terms and conditions governing agency client engagements and website usage with MAULI WEB CO.',
};

export default function TermsPage() {
  return (
    <div className="pt-28 pb-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-royal">Legal Agreement</span>
          <h1 className="font-heading font-black text-3xl sm:text-4xl text-navy mt-1">
            Terms & Conditions
          </h1>
          <p className="text-xs text-slate-400 mt-2">Effective Date: November 27, 2026</p>
        </div>

        <div className="prose prose-slate max-w-none text-sm sm:text-base text-slate-600 leading-relaxed space-y-6">
          <p>
            Welcome to <strong>MAULI WEB CO.</strong> By accessing our website, browsing our portfolio, or submitting project inquiries, you agree to comply with and be bound by the following terms.
          </p>

          <h2 className="font-heading font-bold text-xl text-navy">1. Agency Services & Platform Agnosticism</h2>
          <p>
            Mauli Web Co. provides web design, software development, e-commerce engineering, and digital growth consulting across three primary development paths: Custom Next.js code, Wix Studio, and Squarespace. Platform suitability recommendations are provided in good faith based on the client&rsquo;s specified criteria.
          </p>

          <h2 className="font-heading font-bold text-xl text-navy">2. Intellectual Property & Client Deliverables</h2>
          <p>
            Upon receipt of 100% final contract milestone payment, clients receive full administrative ownership of their Wix or Squarespace sites, or full source code rights to custom software deliverables, as set forth in the individual client Master Services Agreement (MSA).
          </p>

          <h2 className="font-heading font-bold text-xl text-navy">3. Showcase & Concepts</h2>
          <p>
            Unpublished concept prototypes and draft showcase entries displayed in our concept sandbox are for visual demonstration of capabilities only and do not represent endorsements by third-party trademark holders.
          </p>

          <h2 className="font-heading font-bold text-xl text-navy">4. Inquiries & Proposals</h2>
          <p>
            Submitting a project inquiry form does not constitute a binding development contract until a formal statement of work (SOW) is countersigned by both parties.
          </p>

          <h2 className="font-heading font-bold text-xl text-navy">5. Governing Law</h2>
          <p>
            These terms are governed by and construed in accordance with applicable international commercial laws and agency jurisdiction agreements.
          </p>
        </div>
      </div>
    </div>
  );
}
