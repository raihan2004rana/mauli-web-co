import { NextRequest, NextResponse } from 'next/server';
import { getCollection } from '@/lib/db';
import { getAdminSession } from '@/lib/auth';
import { serviceSchema } from '@/lib/validations';
import { ensureDbSeeded } from '@/lib/seed';

export async function GET() {
  await ensureDbSeeded();
  const col = await getCollection('services');
  const services = await col.find({}, { sort: { displayOrder: 1 } });
  return NextResponse.json({ success: true, services });
}

export async function POST(req: NextRequest) {
  await ensureDbSeeded();
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json();
  const parseResult = serviceSchema.safeParse(body);
  if (!parseResult.success) {
    return NextResponse.json({ error: 'Validation failed', details: parseResult.error.format() }, { status: 400 });
  }

  const col = await getCollection('services');
  const result = await col.insertOne(parseResult.data);
  return NextResponse.json({ success: true, service: result.doc }, { status: 201 });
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

  const col = await getCollection('services');
  await col.updateOne({ _id: id }, { $set: updateData });
  const updated = await col.findOne({ _id: id });
  return NextResponse.json({ success: true, service: updated });
}
