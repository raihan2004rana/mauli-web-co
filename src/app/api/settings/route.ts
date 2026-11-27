import { NextRequest, NextResponse } from 'next/server';
import { getCollection } from '@/lib/db';
import { getAdminSession } from '@/lib/auth';
import { ensureDbSeeded } from '@/lib/seed';

export async function GET() {
  await ensureDbSeeded();
  const col = await getCollection('settings');
  const record = await col.findOne({ key: 'main_settings' });
  return NextResponse.json({ success: true, settings: record?.value || {} });
}

export async function PUT(req: NextRequest) {
  await ensureDbSeeded();
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json();
  const col = await getCollection('settings');
  await col.updateOne(
    { key: 'main_settings' },
    { $set: { value: body } }
  );

  return NextResponse.json({ success: true, message: 'Settings saved successfully' });
}
