import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { getCollection } from '@/lib/db';
import { ensureDbSeeded } from '@/lib/seed';

export async function GET() {
  await ensureDbSeeded();
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }

  const usersCol = await getCollection('users');
  const user = await usersCol.findOne({ email: session.email });

  return NextResponse.json({
    authenticated: true,
    user: {
      email: session.email,
      name: user?.name || 'Administrator',
      role: session.role,
    },
  });
}
