'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Project, Inquiry, ConsultationBooking, Order, Testimonial } from '@/lib/types';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import {
  Inbox,
  FolderKanban,
  CheckCircle2,
  Sparkles,
  ArrowUpRight,
  PlusCircle,
  DollarSign,
  AlertTriangle,
  CalendarClock,
  SlidersHorizontal,
  MessageSquareQuote,
  ShoppingBag,
  Settings,
  Ticket,
  Briefcase,
} from 'lucide-react';

export default function AdminOverviewPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [consultations, setConsultations] = useState<ConsultationBooking[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const [projRes, inqRes, consRes, ordRes, testRes] = await Promise.all([
          fetch('/api/portfolio?status=all&admin=true'),
          fetch('/api/inquiries'),
          fetch('/api/consultations'),
          fetch('/api/orders'),
          fetch('/api/testimonials?admin=true'),
        ]);

        if (projRes.ok) {
          const pData = await projRes.json();
          setProjects(pData.projects || []);
        }
        if (inqRes.ok) {
          const iData = await inqRes.json();
          setInquiries(iData.inquiries || []);
        }
        if (consRes.ok) {
          const cData = await consRes.json();
          setConsultations(cData.consultations || []);
        }
        if (ordRes.ok) {
          const oData = await ordRes.json();
          setOrders(oData.orders || []);
        }
        if (testRes.ok) {
          const tData = await testRes.json();
          setTestimonials(tData.testimonials || []);
        }
      } catch (err) {
        console.error('Failed to load admin stats:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchStats();
  }, []);

  const totalInquiries = inquiries.length;
  const newInquiries = inquiries.filter((i) => i.status === 'New').length;
  const wonInquiries = inquiries.filter((i) => i.status === 'Won').length;

  const activeConsultations = consultations.filter((c) => c.status !== 'Cancelled').length;
  const pendingConsultations = consultations.filter((c) => c.status === 'Pending').length;

  const totalRevenue = orders
    .filter((o) => o.paymentStatus === 'Completed')
    .reduce((sum, o) => sum + (o.totalAmount || 0), 0);
  const activeOrders = orders.filter(
    (o) => o.orderStatus !== 'Completed' && o.orderStatus !== 'Cancelled'
  ).length;

  const totalProjects = projects.length;
  const publishedProjects = projects.filter((p) => p.status === 'published').length;
  const draftProjects = projects.filter((p) => p.status === 'draft').length;
  const placeholderCount = projects.filter((p) => p.isPlaceholder).length;

  const customCount = projects.filter((p) => p.platform === 'Custom').length;
  const wixCount = projects.filter((p) => p.platform === 'Wix').length;
  const squarespaceCount = projects.filter((p) => p.platform === 'Squarespace').length;

  return (
    <div className="space-y-8">
      {/* Title Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-black text-2xl sm:text-3xl text-navy">
            Agency Command Center
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Real-time pipeline, portfolio management, and client inquiries.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button href="/admin/content" variant="primary" size="md">
            <SlidersHorizontal className="w-4 h-4 mr-2" />
            <span>Edit Frontend CMS</span>
          </Button>
          <Button href="/admin/consultations" variant="outline" size="md">
            <CalendarClock className="w-4 h-4 mr-2 text-[#0000FF]" />
            <span>Consultations ({activeConsultations})</span>
          </Button>
          <Button href="/admin/portfolio/new" variant="outline" size="md">
            <PlusCircle className="w-4 h-4 mr-2" />
            <span>Add Project</span>
          </Button>
        </div>
      </div>

      {/* Concept Notice Alert if placeholders exist */}
      {placeholderCount > 0 && (
        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 flex items-start gap-3.5 shadow-sm">
          <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="text-xs leading-relaxed">
            <span className="font-bold">Initial Concept Showcase Status:</span> Currently,{' '}
            <strong>{placeholderCount} draft showcase concepts</strong> (Maison Élora, Atelier North, Verde Living, FlowPilot) are configured. As required, these are unpublished placeholders, not verified client work. You can replace, edit, or publish them anytime in{' '}
            <Link href="/admin/portfolio" className="underline font-bold text-amber-950">
              Portfolio Management
            </Link>.
          </div>
        </div>
      )}

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-5">
        
        {/* Total Inquiries */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Total Leads</span>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="font-heading font-black text-3xl text-navy">{totalInquiries}</span>
              {newInquiries > 0 && (
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                  {newInquiries} New
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500 mt-1">Direct inquiries via web form</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-royal flex items-center justify-center">
            <Inbox className="w-5 h-5" />
          </div>
        </div>

        {/* Consultation Bookings */}
        <Link href="/admin/consultations" className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-[#0000FF]/40 shadow-sm flex items-start justify-between transition-colors">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Consultations</span>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="font-heading font-black text-3xl text-navy">{activeConsultations}</span>
              {pendingConsultations > 0 && (
                <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">
                  {pendingConsultations} Pending
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500 mt-1">Manage scheduled strategy calls</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0000FF] flex items-center justify-center">
            <CalendarClock className="w-5 h-5" />
          </div>
        </Link>

        {/* Won Clients */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Won Projects</span>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="font-heading font-black text-3xl text-navy">{wonInquiries}</span>
              <span className="text-xs text-slate-400 font-mono">
                {totalInquiries > 0 ? `${Math.round((wonInquiries / totalInquiries) * 100)}%` : '0%'} close
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">Converted client contracts</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>

        {/* Portfolio Published */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Published Works</span>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="font-heading font-black text-3xl text-navy">{publishedProjects}</span>
              <span className="text-xs font-semibold text-slate-400">of {totalProjects} Total</span>
            </div>
            <p className="text-xs text-slate-500 mt-1">Live on public showcase</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-navy/10 text-navy flex items-center justify-center">
            <FolderKanban className="w-5 h-5" />
          </div>
        </div>

        {/* Draft Concepts */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Orders &amp; Revenue</span>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="font-heading font-black text-3xl text-navy">${totalRevenue.toLocaleString()}</span>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                {activeOrders} Active
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">{testimonials.length} testimonials &bull; {draftProjects} draft works</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <DollarSign className="w-5 h-5" />
          </div>
        </div>

      </div>

      {/* Full Website Control Launchpad */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h2 className="font-heading font-black text-lg text-navy">
              Complete Website Control Launchpad
            </h2>
            <p className="text-xs text-slate-500">
              Jump straight to any section to update live frontend copy, showcase works, services, or host profile.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-8 gap-3 text-xs">
          {[
            { label: 'Frontend CMS', sub: 'Home, Hubs & About', href: '/admin/content', icon: SlidersHorizontal },
            { label: 'Testimonials', sub: `${testimonials.length} Entries`, href: '/admin/testimonials', icon: MessageSquareQuote },
            { label: 'Orders', sub: `${orders.length} Total`, href: '/admin/orders', icon: ShoppingBag },
            { label: 'Consultations', sub: `${activeConsultations} Booked`, href: '/admin/consultations', icon: CalendarClock },
            { label: 'Leads CRM', sub: `${totalInquiries} Inquiries`, href: '/admin/inquiries', icon: Inbox },
            { label: 'Services Store', sub: 'Packages & Add-ons', href: '/admin/services', icon: Briefcase },
            { label: 'Coupons & Price', sub: 'Promos & Tiers', href: '/admin/pricing', icon: Ticket },
            { label: 'Host & Settings', sub: 'Meet, Slots & SEO', href: '/admin/settings', icon: Settings },
          ].map((tile) => {
            const TileIcon = tile.icon;
            return (
              <Link
                key={tile.href}
                href={tile.href}
                className="p-3.5 rounded-xl bg-lightBg hover:bg-[#0000FF] text-navy hover:text-white border border-slate-200 hover:border-[#0000FF] transition-all group space-y-1.5"
              >
                <TileIcon className="w-4 h-4 text-[#0000FF] group-hover:text-[#CCFF00] transition-colors" />
                <strong className="block font-bold leading-tight">{tile.label}</strong>
                <span className="text-[10px] text-slate-500 group-hover:text-blue-100 block">
                  {tile.sub}
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Platform Distribution & Recent Leads */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Recent Inquiries List */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h3 className="font-heading font-black text-lg text-navy">
                Recent Client Inquiries
              </h3>
              <p className="text-xs text-slate-500">Latest submissions awaiting agency review</p>
            </div>
            <Link
              href="/admin/inquiries"
              className="text-xs font-bold text-royal hover:underline flex items-center gap-1"
            >
              <span>View All Leads</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-slate-100">
            {inquiries.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-500">
                No inquiries received yet. Submit an inquiry from the public contact page to test!
              </div>
            ) : (
              inquiries.slice(0, 5).map((inquiry) => (
                <div key={inquiry._id || inquiry.id} className="p-5 hover:bg-slate-50/80 transition-colors flex items-center justify-between gap-4">
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-navy truncate">{inquiry.name}</span>
                      {inquiry.company && (
                        <span className="text-xs text-slate-400 truncate">&bull; {inquiry.company}</span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 truncate max-w-md">
                      {inquiry.description}
                    </p>
                    <div className="flex items-center gap-2 pt-1 text-[11px] text-slate-400">
                      <span>Pref: <strong className="text-slate-600">{inquiry.preferredPlatform}</strong></span>
                      <span>&bull;</span>
                      <span>Budget: <strong className="text-slate-600">{inquiry.budgetRange}</strong></span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span
                      className={`text-xs px-2.5 py-1 rounded-full font-bold ${
                        inquiry.status === 'New'
                          ? 'bg-blue-100 text-blue-800'
                          : inquiry.status === 'Won'
                          ? 'bg-emerald-100 text-emerald-800'
                          : inquiry.status === 'Proposal Sent'
                          ? 'bg-purple-100 text-purple-800'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {inquiry.status}
                    </span>
                    <Link
                      href="/admin/inquiries"
                      className="text-xs text-royal hover:underline font-semibold"
                    >
                      Manage
                    </Link>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Platform Breakdown Card */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-6">
          <div>
            <h3 className="font-heading font-black text-lg text-navy">
              Platform Portfolio Balance
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Reflecting our 3 core agency delivery pillars.
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-bold text-navy flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#0000FF]" />
                  <span>Custom Development</span>
                </span>
                <span className="font-mono text-slate-500">{customCount} projects</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full bg-[#0000FF] rounded-full"
                  style={{ width: `${totalProjects ? (customCount / totalProjects) * 100 : 33}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-bold text-navy flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                  <span>Wix Studio</span>
                </span>
                <span className="font-mono text-slate-500">{wixCount} projects</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full bg-amber-500 rounded-full"
                  style={{ width: `${totalProjects ? (wixCount / totalProjects) * 100 : 33}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-bold text-navy flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
                  <span>Squarespace</span>
                </span>
                <span className="font-mono text-slate-500">{squarespaceCount} projects</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full bg-emerald-600 rounded-full"
                  style={{ width: `${totalProjects ? (squarespaceCount / totalProjects) * 100 : 33}%` }}
                />
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 space-y-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
              Quick Shortcuts:
            </span>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <Link
                href="/admin/portfolio/new"
                className="p-2.5 rounded-lg bg-lightBg hover:bg-slate-100 text-navy font-semibold text-center transition-colors"
              >
                + New Project
              </Link>
              <Link
                href="/admin/pricing"
                className="p-2.5 rounded-lg bg-lightBg hover:bg-slate-100 text-navy font-semibold text-center transition-colors"
              >
                Edit Pricing
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
