'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { inquirySchema } from '@/lib/validations';
import { z } from 'zod';
import { Button } from '@/components/ui/Button';
import { CheckCircle2, AlertCircle, Sparkles, Send, HelpCircle, Layers, Code2, Layout } from 'lucide-react';

type FormData = z.infer<typeof inquirySchema>;

interface InquiryFormProps {
  initialPlatform?: string;
}

export const InquiryForm: React.FC<InquiryFormProps> = ({ initialPlatform }) => {
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  // Parse initial platform param if passed from query
  let defaultPlatform: any = 'Not Sure — Recommend the Best Platform';
  if (initialPlatform) {
    const lower = initialPlatform.toLowerCase();
    if (lower.includes('custom')) defaultPlatform = 'Custom Development';
    else if (lower.includes('wix')) defaultPlatform = 'Wix';
    else if (lower.includes('square')) defaultPlatform = 'Squarespace';
  }

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      preferredPlatform: defaultPlatform,
      budgetRange: '$2,500 – $5,000 USD',
      websiteType: 'Business / Corporate Showcase',
      description: '',
      company: '',
      deadline: '',
      referenceUrl: '',
    },
  });

  const selectedPlatform = watch('preferredPlatform');

  const onSubmit = async (data: FormData) => {
    setServerError(null);
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await res.json();
      if (!res.ok) {
        throw new Error(result.error || 'Failed to submit inquiry');
      }

      setSubmitted(true);
      reset();
    } catch (err: any) {
      setServerError(err.message || 'An unexpected error occurred. Please try again.');
    }
  };

  const platformOptions = [
    {
      value: 'Custom Development',
      label: 'Custom Development',
      desc: 'Next.js, TypeScript & scalable web applications',
      icon: Code2,
    },
    {
      value: 'Wix',
      label: 'Wix Studio',
      desc: 'Dynamic layouts, e-commerce, bookings & client CMS',
      icon: Layers,
    },
    {
      value: 'Squarespace',
      label: 'Squarespace',
      desc: 'Editorial minimalism, fine typography & portfolios',
      icon: Layout,
    },
    {
      value: 'Not Sure — Recommend the Best Platform',
      label: 'Not Sure — Recommend Best Platform',
      desc: 'We evaluate your scope and recommend the right fit',
      icon: HelpCircle,
    },
  ];

  if (submitted) {
    return (
      <div className="bg-white rounded-2xl p-8 sm:p-12 border border-emerald-200 shadow-premium text-center space-y-6 animate-in zoom-in-95 duration-200">
        <div className="w-16 h-16 rounded-full bg-emerald-100 border border-emerald-200 flex items-center justify-center mx-auto text-emerald-600">
          <CheckCircle2 className="w-8 h-8" />
        </div>

        <div className="space-y-2 max-w-lg mx-auto">
          <h3 className="font-heading font-black text-2xl sm:text-3xl text-navy">
            Inquiry Received
          </h3>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Thank you for reaching out to <strong>MAULI WEB CO.</strong> Our senior team is reviewing your project details. We will respond with an initial architectural roadmap within <strong>24 business hours</strong>.
          </p>
        </div>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            onClick={() => setSubmitted(false)}
            variant="outline"
            size="md"
          >
            <span>Submit Another Project</span>
          </Button>
          <Button
            href="/portfolio"
            variant="navy"
            size="md"
          >
            <span>Explore Case Studies While You Wait</span>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white rounded-2xl p-6 sm:p-10 border border-surfaceBorder shadow-premium space-y-8"
      noValidate
    >
      {serverError && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          <span>{serverError}</span>
        </div>
      )}

      {/* 1. Client Identity */}
      <div className="space-y-4">
        <h3 className="font-heading font-black text-lg text-navy pb-2 border-b border-slate-100 flex items-center gap-2">
          <span className="w-6 h-6 rounded-full bg-[#0000FF]/10 text-[#0000FF] text-xs flex items-center justify-center font-mono">1</span>
          <span>Contact Information</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Your Name <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              {...register('name')}
              placeholder="e.g. Julian Vance"
              className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0000FF]/30 focus:border-[#0000FF] text-navy bg-lightBg/50"
            />
            {errors.name && (
              <p className="text-xs text-rose-600 mt-1 font-medium">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Work Email <span className="text-rose-500">*</span>
            </label>
            <input
              type="email"
              {...register('email')}
              placeholder="e.g. julian@company.com"
              className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0000FF]/30 focus:border-[#0000FF] text-navy bg-lightBg/50"
            />
            {errors.email && (
              <p className="text-xs text-rose-600 mt-1 font-medium">{errors.email.message}</p>
            )}
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Company or Organization Name <span className="text-slate-400 font-normal">(Optional)</span>
          </label>
          <input
            type="text"
            {...register('company')}
            placeholder="e.g. Vance Architecture Studio"
            className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0000FF]/30 focus:border-[#0000FF] text-navy bg-lightBg/50"
          />
        </div>
      </div>

      {/* 2. Platform Selection */}
      <div className="space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-slate-100">
          <h3 className="font-heading font-black text-lg text-navy flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-[#0000FF]/10 text-[#0000FF] text-xs flex items-center justify-center font-mono">2</span>
            <span>Preferred Platform Approach</span>
          </h3>
          <span className="text-xs text-slate-400">Select one option</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {platformOptions.map((opt) => {
            const Icon = opt.icon;
            const isSelected = selectedPlatform === opt.value;
            return (
              <div
                key={opt.value}
                onClick={() => setValue('preferredPlatform', opt.value as any, { shouldValidate: true })}
                className={`p-4 rounded-xl border cursor-pointer transition-all flex items-start gap-3.5 ${
                  isSelected
                    ? 'border-[#0000FF] bg-[#0000FF]/5 ring-2 ring-[#0000FF]/25 shadow-sm'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                    isSelected ? 'bg-[#0000FF] text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className={`text-sm font-bold ${isSelected ? 'text-[#0000FF]' : 'text-navy'}`}>
                    {opt.label}
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{opt.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
        {errors.preferredPlatform && (
          <p className="text-xs text-rose-600 font-medium">{errors.preferredPlatform.message}</p>
        )}
      </div>

      {/* 3. Scope & Requirements */}
      <div className="space-y-4">
        <h3 className="font-heading font-black text-lg text-navy pb-2 border-b border-slate-100 flex items-center gap-2">
          <span className="w-6 h-6 rounded-full bg-[#0000FF]/10 text-[#0000FF] text-xs flex items-center justify-center font-mono">3</span>
          <span>Project Specifications</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Website Type <span className="text-rose-500">*</span>
            </label>
            <select
              {...register('websiteType')}
              className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0000FF]/30 focus:border-[#0000FF] text-navy bg-lightBg/50"
            >
              <option value="Business / Corporate Showcase">Business / Corporate Showcase</option>
              <option value="E-Commerce / Online Store">E-Commerce / Online Store</option>
              <option value="Portfolio / Creative Monograph">Portfolio / Creative Monograph</option>
              <option value="SaaS Platform / Web Application">SaaS Platform / Web Application</option>
              <option value="Appointment Booking & Memberships">Appointment Booking & Memberships</option>
              <option value="Marketing & High-Converting Landing Page">Marketing & High-Converting Landing Page</option>
              <option value="Platform Redesign & Migration">Platform Redesign & Migration</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Estimated Budget Range <span className="text-rose-500">*</span>
            </label>
            <select
              {...register('budgetRange')}
              className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0000FF]/30 focus:border-[#0000FF] text-navy bg-lightBg/50"
            >
              <option value="$1,800 – $2,500 USD">$1,800 – $2,500 USD (Typical Squarespace / Simple Wix)</option>
              <option value="$2,500 – $5,000 USD">$2,500 – $5,000 USD (Dynamic Wix Studio / E-Commerce)</option>
              <option value="$5,000 – $10,000 USD">$5,000 – $10,000 USD (Custom Next.js Application)</option>
              <option value="$10,000+ USD">$10,000+ USD (Enterprise Architecture / Large Scale)</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Target Launch Timeline <span className="text-slate-400 font-normal">(Optional)</span>
            </label>
            <input
              type="text"
              {...register('deadline')}
              placeholder="e.g. Within 4 weeks, or Q3 2026"
              className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0000FF]/30 focus:border-[#0000FF] text-navy bg-lightBg/50"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Existing Website or Reference URL <span className="text-slate-400 font-normal">(Optional)</span>
            </label>
            <input
              type="url"
              {...register('referenceUrl')}
              placeholder="https://example.com"
              className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0000FF]/30 focus:border-[#0000FF] text-navy bg-lightBg/50"
            />
            {errors.referenceUrl && (
              <p className="text-xs text-rose-600 mt-1 font-medium">{errors.referenceUrl.message}</p>
            )}
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Project Description & Objectives <span className="text-rose-500">*</span>
          </label>
          <textarea
            rows={4}
            {...register('description')}
            placeholder="Tell us about your brand, what key features you need, and what success looks like for this website..."
            className="w-full p-3.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0000FF]/30 focus:border-[#0000FF] text-navy bg-lightBg/50"
          />
          {errors.description && (
            <p className="text-xs text-rose-600 mt-1 font-medium">{errors.description.message}</p>
          )}
        </div>
      </div>

      {/* Submit Action */}
      <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-slate-500">
          We protect your privacy. Your inquiry is confidential and never shared with third parties.
        </p>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full sm:w-auto shrink-0 px-8 py-3.5 rounded-full bg-[#0000FF] hover:bg-[#0000CC] text-white font-heading font-black text-xs uppercase tracking-wider shadow-lg shadow-[#0000FF]/25 hover:shadow-[#0000FF]/40 transition-all active:scale-[0.98] disabled:opacity-60 flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>{isSubmitting ? 'Submitting...' : 'Submit Project Inquiry'}</span>
          <Send className="w-4 h-4 ml-1" />
        </button>
      </div>
    </form>
  );
};
