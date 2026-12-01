import React from 'react';
import { cookies } from 'next/headers';
import { verifyAdminToken } from '@/lib/auth';
import { AdminShell } from '@/components/layout/AdminShell';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = cookies();
  const token = cookieStore.get('mauli_admin_token')?.value;
  const session = token ? verifyAdminToken(token) : null;

  return (
    <AdminShell hasSession={Boolean(session)} adminEmail={session?.email || null}>
      {children}
    </AdminShell>
  );
}
