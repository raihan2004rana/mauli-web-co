import { NextRequest, NextResponse } from 'next/server';
import { getCollection } from '@/lib/db';
import { ensureDbSeeded } from '@/lib/seed';

export async function POST(req: NextRequest) {
  try {
    await ensureDbSeeded();
    const body = await req.json();
    const { code, subtotal } = body;

    if (!code || typeof code !== 'string') {
      return NextResponse.json({ valid: false, error: 'Please enter a coupon code' }, { status: 400 });
    }

    const couponsCol = await getCollection('coupons');
    const coupon = await couponsCol.findOne({
      code: code.trim().toUpperCase(),
      isActive: true,
    });

    if (!coupon) {
      return NextResponse.json({ valid: false, error: 'Invalid or inactive promotional code' }, { status: 400 });
    }

    // Check expiry
    if (coupon.expiryDate && new Date(coupon.expiryDate) < new Date()) {
      return NextResponse.json({ valid: false, error: 'This coupon code has expired' }, { status: 400 });
    }

    // Check max usage
    if (coupon.maxUsage && coupon.currentUsage >= coupon.maxUsage) {
      return NextResponse.json({ valid: false, error: 'This coupon has reached its maximum redemption limit' }, { status: 400 });
    }

    const rawSubtotal = body.subtotal !== undefined ? body.subtotal : body.orderSubtotal;
    const numSubtotal = Number(rawSubtotal) || 0;

    // Check minimum order amount
    if (coupon.minOrderAmount && numSubtotal < coupon.minOrderAmount) {
      return NextResponse.json({
        valid: false,
        error: `Order minimum of $${coupon.minOrderAmount.toLocaleString()} required for this coupon code`,
      }, { status: 400 });
    }

    let discountAmount = 0;
    if (coupon.discountType === 'percentage') {
      discountAmount = Math.round((numSubtotal * coupon.discountValue) / 100);
    } else {
      discountAmount = Math.min(numSubtotal, coupon.discountValue);
    }

    const newTotal = Math.max(0, numSubtotal - discountAmount);

    return NextResponse.json({
      valid: true,
      code: coupon.code,
      discountType: coupon.discountType,
      discountValue: coupon.discountValue,
      discountAmount,
      newTotal,
      finalTotal: newTotal,
      message: `Coupon applied: ${
        coupon.discountType === 'percentage'
          ? `${coupon.discountValue}% discount`
          : `$${coupon.discountValue} discount`
      }`,
    });
  } catch (err: any) {
    return NextResponse.json({ valid: false, error: 'Error validating promotional code' }, { status: 500 });
  }
}
