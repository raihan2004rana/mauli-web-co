'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  FolderKanban,
  PlusCircle,
  Inbox,
  ShoppingBag,
  Ticket,
  Briefcase,
  DollarSign,
  Settings,
  LogOut,
  ExternalLink,
  CalendarClock,
  SlidersHorizontal,
  MessageSquareQuote,
  Menu,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export const AdminSidebar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.push('/admin/login');
      router.refresh();
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  const navItems = [
    { name: 'Overview', href: '/admin', icon: LayoutDashboard },
    { name: 'Frontend CMS', href: '/admin/content', icon: SlidersHorizontal },
    { name: 'Testimonials', href: '/admin/testimonials', icon: MessageSquareQuote },
    { name: 'Orders & Production', href: '/admin/orders', icon: ShoppingBag },
    { name: 'Consultations', href: '/admin/consultations', icon: CalendarClock },
    { name: 'Client Inquiries', href: '/admin/inquiries', icon: Inbox },
    { name: 'Services Marketplace', href: '/admin/services', icon: Briefcase },
    { name: 'Coupons & Promos', href: '/admin/coupons', icon: Ticket },
    { name: 'Portfolio CMS', href: '/admin/portfolio', icon: FolderKanban },
    { name: 'Add Project', href: '/admin/portfolio/new', icon: PlusCircle },
    { name: 'Pricing CMS', href: '/admin/pricing', icon: DollarSign },
    { name: 'Settings & Host', href: '/admin/settings', icon: Settings },
  ];

  const sidebarBody = (
    <div className="flex flex-col justify-between h-full">
      <div>
        {/* Brand */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <Link href="/admin" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#CCFF00] flex items-center justify-center font-heading font-black text-[#151515] text-lg shadow-sm">
              M
            </div>
            <div>
              <span className="font-heading font-black text-base tracking-tight text-white block">
                MAULI <span className="text-[#CCFF00]">ADMIN</span>
              </span>
              <span className="text-[10px] uppercase font-mono text-slate-400 block tracking-wider">
                Full Site Control
              </span>
            </div>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="p-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const hasMoreSpecificMatch = navItems.some(
              (other) =>
                other.href !== item.href &&
                other.href.startsWith(`${item.href}/`) &&
                (pathname === other.href || pathname.startsWith(`${other.href}/`))
            );
            const isActive =
              item.href === '/admin'
                ? pathname === '/admin'
                : !hasMoreSpecificMatch &&
                  (pathname === item.href || pathname.startsWith(`${item.href}/`));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-[#0000FF] text-white shadow-md shadow-blue-950/40'
                    : 'text-slate-300 hover:text-white hover:bg-white/10'
                )}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer controls */}
      <div className="p-4 border-t border-white/10 space-y-2">
        <Link
          href="/"
          target="_blank"
          className="flex items-center justify-between px-3.5 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
        >
          <span className="flex items-center gap-2">
            <ExternalLink className="w-3.5 h-3.5 text-[#CCFF00]" />
            <span>View Live Website</span>
          </span>
          <span className="text-[10px] bg-white/10 px-1.5 py-0.5 rounded text-slate-300">Live</span>
        </Link>

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold text-rose-300 hover:text-rose-200 hover:bg-rose-950/40 transition-colors text-left"
        >
          <LogOut className="w-3.5 h-3.5 shrink-0" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Sidebar Trigger */}
      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        className="lg:hidden fixed bottom-5 right-5 z-40 w-12 h-12 rounded-full bg-[#0000FF] text-white shadow-xl flex items-center justify-center border border-white/20"
        aria-label="Open admin menu"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 bg-navy text-white flex-col justify-between shrink-0 min-h-screen border-r border-navy-light/30 sticky top-0 h-screen overflow-y-auto">
        {sidebarBody}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[85vw] bg-navy text-white h-full overflow-y-auto shadow-2xl">
            {sidebarBody}
          </aside>
        </div>
      )}
    </>
  );
};
