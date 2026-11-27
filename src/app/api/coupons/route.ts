import { NextRequest, NextResponse } from 'next/server';
import { getCollection } from '@/lib/db';
import { getAdminSession } from '@/lib/auth';
import { ensureDbSeeded } from '@/lib/seed';

export async function GET() {
  await ensureDbSeeded();
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const couponsCol = await getCollection('coupons');
  const coupons = await couponsCol.find({}, { sort: { createdAt: -1 } });
  return NextResponse.json({ success: true, coupons });
}

export async function POST(req: NextRequest) {
  await ensureDbSeeded();
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json();
  const { code, discountType, discountValue, expiryDate, maxUsage, minOrderAmount, isActive } = body;

  if (!code || !discountValue) {
    return NextResponse.json({ error: 'Code and discount value are required' }, { status: 400 });
  }

  const couponsCol = await getCollection('coupons');
  const existing = await couponsCol.findOne({ code: code.trim().toUpperCase() });
  if (existing) {
    return NextResponse.json({ error: 'A coupon with this code already exists' }, { status: 400 });
  }

  const newCoupon = {
    code: code.trim().toUpperCase(),
    discountType: discountType || 'percentage',
    discountValue: Number(discountValue),
    expiryDate: expiryDate || undefined,
    maxUsage: Number(maxUsage) || 100,
    currentUsage: 0,
    minOrderAmount: Number(minOrderAmount) || 0,
    isActive: isActive ?? true,
    createdAt: new Date().toISOString(),
  };

  const result = await couponsCol.insertOne(newCoupon);
  return NextResponse.json({ success: true, coupon: result.doc }, { status: 201 });
}

export async function DELETE(req: NextRequest) {
  await ensureDbSeeded();
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  const code = searchParams.get('code');
  if (!id && !code) {
    return NextResponse.json({ error: 'Coupon ID or code required' }, { status: 400 });
  }

  const couponsCol = await getCollection('coupons');
  if (id) {
    await couponsCol.deleteOne({ _id: id });
  } else if (code) {
    await couponsCol.deleteOne({ code: code.trim().toUpperCase() });
  }
  return NextResponse.json({ success: true, message: 'Coupon removed' });
}
