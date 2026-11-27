import { NextRequest, NextResponse } from 'next/server';
import { getCollection } from '@/lib/db';
import { getAdminSession } from '@/lib/auth';
import { pricingSchema } from '@/lib/validations';
import { ensureDbSeeded } from '@/lib/seed';

export async function GET() {
  await ensureDbSeeded();
  const col = await getCollection('pricing');
  const tiers = await col.find({}, { sort: { displayOrder: 1 } });
  return NextResponse.json({ success: true, tiers });
}

export async function POST(req: NextRequest) {
  await ensureDbSeeded();
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json();
  const parseResult = pricingSchema.safeParse(body);
  if (!parseResult.success) {
    return NextResponse.json({ error: 'Validation failed', details: parseResult.error.format() }, { status: 400 });
  }

  const col = await getCollection('pricing');
  const result = await col.insertOne(parseResult.data);
  return NextResponse.json({ success: true, tier: result.doc }, { status: 201 });
}

export async function PUT(req: NextRequest) {
  await ensureDbSeeded();
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json();
  const { id, ...updateData } = body;
  if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 });

  const col = await getCollection('pricing');
  await col.updateOne({ _id: id }, { $set: updateData });
  const updated = await col.findOne({ _id: id });
  return NextResponse.json({ success: true, tier: updated });
}
