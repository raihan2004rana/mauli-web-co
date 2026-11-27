import React from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for MAULI WEB CO. Explaining our data collection, security standards, and international compliance.',
};

export default function PrivacyPage() {
  return (
    <div className="pt-28 pb-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-royal">Legal & Compliance</span>
          <h1 className="font-heading font-black text-3xl sm:text-4xl text-navy mt-1">
            Privacy Policy
          </h1>
          <p className="text-xs text-slate-400 mt-2">Effective Date: November 27, 2026</p>
        </div>

        <div className="prose prose-slate max-w-none text-sm sm:text-base text-slate-600 leading-relaxed space-y-6">
          <p>
            At <strong>MAULI WEB CO.</strong> (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;), we respect your privacy and are committed to protecting any personal information you provide when using our website or submitting project inquiries.
          </p>

          <h2 className="font-heading font-bold text-xl text-navy">1. Information We Collect</h2>
          <p>
            When you complete an inquiry form on our website, we may collect your name, work email address, company name, project specifications, budget expectations, timeline goals, and reference links. We collect this information solely to assess your project requirements and communicate architectural proposals.
          </p>

          <h2 className="font-heading font-bold text-xl text-navy">2. How We Use Your Information</h2>
          <ul className="list-disc pl-5 space-y-1 text-slate-600">
            <li>To evaluate your project requirements and recommend the optimal platform (Custom Code, Wix Studio, or Squarespace).</li>
            <li>To prepare transparent milestone estimates and contractual agreements.</li>
            <li>To communicate project status, deliverable updates, and client onboarding instructions.</li>
          </ul>

          <h2 className="font-heading font-bold text-xl text-navy">3. Information Protection & No Selling</h2>
          <p>
            We do not sell, trade, rent, or commercialize your personal or project data with any third parties or marketing brokers. All data submitted via our inquiry engine is stored securely in encrypted databases.
          </p>

          <h2 className="font-heading font-bold text-xl text-navy">4. Contact Inquiries</h2>
          <p>
            If you have questions regarding our privacy practices or wish to request data deletion, please contact us at <a href="mailto:contact@mauliweb.co" className="text-royal font-semibold hover:underline">contact@mauliweb.co</a>.
          </p>
        </div>
      </div>
    </div>
  );
}
