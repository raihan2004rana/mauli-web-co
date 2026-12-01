'use client';

import React, { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { AdminSidebar } from '@/components/layout/AdminSidebar';

interface AdminShellProps {
  hasSession: boolean;
  adminEmail?: string | null;
  children: React.ReactNode;
}

export const AdminShell: React.FC<AdminShellProps> = ({
  hasSession,
  adminEmail,
  children,
}) => {
  const pathname = usePathname();
  const router = useRouter();
  const isLoginPage = pathname === '/admin/login';

  useEffect(() => {
    if (!hasSession && !isLoginPage) {
      router.replace('/admin/login');
    }
  }, [hasSession, isLoginPage, router]);

  if (isLoginPage) {
    return <>{children}</>;
  }

  if (!hasSession) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 text-xs font-mono text-slate-500">
        Verifying admin session...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-slate-50 font-sans">
      <AdminSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between gap-3 sticky top-0 z-30">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-slate-500 truncate">
              Mauli Command Center <span className="hidden sm:inline">&bull; Live Production CMS</span>
            </span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <div className="text-right min-w-0">
              <span className="text-xs font-bold text-navy block truncate max-w-[130px] sm:max-w-none">
                {adminEmail || 'admin@mauliweb.co'}
              </span>
              <span className="text-[10px] text-slate-400 uppercase font-mono block">
                Super Admin
              </span>
            </div>
            <div className="w-8 h-8 rounded-full bg-navy text-white flex items-center justify-center font-bold text-xs shrink-0">
              AD
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto overflow-x-hidden">{children}</main>
      </div>
    </div>
  );
};
