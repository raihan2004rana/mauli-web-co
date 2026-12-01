'use client';

import React from 'react';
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
} from 'lucide-react';
import { cn } from '@/lib/utils';

export const AdminSidebar = () => {
  const pathname = usePathname();
  const router = useRouter();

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
    { name: 'Orders & Production', href: '/admin/orders', icon: ShoppingBag },
    { name: 'Services Marketplace', href: '/admin/services', icon: Briefcase },
    { name: 'Coupons & Promos', href: '/admin/coupons', icon: Ticket },
    { name: 'Consultations', href: '/admin/consultations', icon: CalendarClock },
    { name: 'Client Inquiries', href: '/admin/inquiries', icon: Inbox },
    { name: 'Portfolio CMS', href: '/admin/portfolio', icon: FolderKanban },
    { name: 'Add Project', href: '/admin/portfolio/new', icon: PlusCircle },
    { name: 'Pricing CMS', href: '/admin/pricing', icon: DollarSign },
    { name: 'Settings & SEO', href: '/admin/settings', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-navy text-white flex flex-col justify-between shrink-0 min-h-screen border-r border-navy-light/30">
      <div>
        {/* Brand */}
        <div className="p-6 border-b border-white/10">
          <Link href="/admin" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-royal flex items-center justify-center font-heading font-black text-white text-lg shadow-sm">
              M
            </div>
            <div>
              <span className="font-heading font-black text-base tracking-tight text-white block">
                MAULI <span className="text-sky">ADMIN</span>
              </span>
              <span className="text-[10px] uppercase font-mono text-slate-400 block tracking-wider">
                Agency & Marketplace Hub
              </span>
            </div>
          </Link>
        </div>

        {/* Navigation Items */}
        <nav className="p-4 space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-royal text-white shadow-md shadow-royal/30'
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
          href="/services"
          target="_blank"
          className="flex items-center justify-between px-3.5 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
        >
          <span className="flex items-center gap-2">
            <ExternalLink className="w-3.5 h-3.5 text-sky" />
            <span>Marketplace Store</span>
          </span>
          <span className="text-[10px] bg-white/10 px-1.5 py-0.5 rounded text-slate-400">Live</span>
        </Link>

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold text-rose-300 hover:text-rose-200 hover:bg-rose-950/40 transition-colors text-left"
        >
          <LogOut className="w-3.5 h-3.5 shrink-0" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
};
