import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { getCollection } from '@/lib/db';
import { ensureDbSeeded } from '@/lib/seed';
import { getPaymentProvider } from '@/lib/payments';
import { Order, ProductizedService } from '@/lib/types';

export async function POST(req: NextRequest) {
  try {
    await ensureDbSeeded();
    const body = await req.json();

    const {
      serviceSlug,
      packageTier,
      packageId,
      selectedAddOnIds = [],
      couponCode,
      customerInfo,
    } = body;

    // 1. Basic validation
    if (!serviceSlug || !customerInfo || !customerInfo.name || !customerInfo.email || !customerInfo.projectDescription) {
      return NextResponse.json(
        { error: 'Please complete all required fields including name, email, and project description.' },
        { status: 400 }
      );
    }

    // 2. Fetch service from database — NEVER trust client-submitted price
    const servicesCol = await getCollection('services');
    const service: ProductizedService = await servicesCol.findOne({
      slug: serviceSlug,
      status: 'published',
    });

    if (!service) {
      return NextResponse.json(
        { error: 'The requested service is not currently available for direct purchase.' },
        { status: 404 }
      );
    }

    // 3. Resolve package price from database
    const targetTierOrId = packageTier || packageId || 'Professional';
    let matchedPackage = service.packages?.find(
      (p) =>
        p.tier === targetTierOrId ||
        p.id === targetTierOrId ||
        p.name.toLowerCase() === targetTierOrId.toLowerCase() ||
        (targetTierOrId.toLowerCase().includes('starter') && p.tier === 'Starter') ||
        (targetTierOrId.toLowerCase().includes('pro') && p.tier === 'Professional') ||
        (targetTierOrId.toLowerCase().includes('premium') && p.tier === 'Premium')
    );
    if (!matchedPackage && service.packages && service.packages.length > 0) {
      matchedPackage = service.packages[0];
    }

    const packagePrice = matchedPackage
      ? matchedPackage.salePrice || matchedPackage.price
      : service.salePrice || service.regularPrice;

    const packageName = matchedPackage ? matchedPackage.name : `${service.name} Standard`;

    // 4. Resolve and calculate add-ons from database
    const selectedAddOns: { id: string; name: string; price: number }[] = [];
    let addOnsTotal = 0;

    if (Array.isArray(selectedAddOnIds) && service.addOns) {
      for (const addOnId of selectedAddOnIds) {
        const found = service.addOns.find((a) => a.id === addOnId);
        if (found) {
          selectedAddOns.push({
            id: found.id,
            name: found.name,
            price: found.price,
          });
          addOnsTotal += found.price;
        }
      }
    }

    const subtotal = packagePrice + addOnsTotal;

    // 5. Server-side coupon verification
    let discountAmount = 0;
    let validCouponCode: string | undefined = undefined;

    if (couponCode && typeof couponCode === 'string') {
      const couponsCol = await getCollection('coupons');
      const coupon = await couponsCol.findOne({
        code: couponCode.trim().toUpperCase(),
        isActive: true,
      });

      if (coupon) {
        const notExpired = !coupon.expiryDate || new Date(coupon.expiryDate) >= new Date();
        const underLimit = !coupon.maxUsage || coupon.currentUsage < coupon.maxUsage;
        const meetsMin = !coupon.minOrderAmount || subtotal >= coupon.minOrderAmount;

        if (notExpired && underLimit && meetsMin) {
          validCouponCode = coupon.code;
          if (coupon.discountType === 'percentage') {
            discountAmount = Math.round((subtotal * coupon.discountValue) / 100);
          } else {
            discountAmount = Math.min(subtotal, coupon.discountValue);
          }
        }
      }
    }

    const totalAmount = Math.max(0, subtotal - discountAmount);

    // 6. Generate order identifiers
    const timestampSuffix = Date.now().toString().slice(-6);
    const randomSuffix = Math.floor(Math.random() * 900 + 100);
    const orderNumber = `MWC-${timestampSuffix}-${randomSuffix}`;
    const orderToken = crypto.randomBytes(24).toString('hex');

    // 7. Create Pending Order record in database
    const ordersCol = await getCollection('orders');
    const orderRecord: Omit<Order, '_id' | 'id'> = {
      orderNumber,
      customerInfo: {
        name: customerInfo.name.trim(),
        email: customerInfo.email.trim().toLowerCase(),
        company: customerInfo.company?.trim(),
        existingUrl: customerInfo.existingUrl?.trim(),
        projectDescription: customerInfo.projectDescription.trim(),
        preferredPlatform: service.platform,
        referenceWebsites: customerInfo.referenceWebsites?.trim(),
        specialRequirements: customerInfo.specialRequirements?.trim(),
      },
      serviceId: service._id || service.id || '',
      serviceName: service.name,
      serviceSlug: service.slug,
      platform: service.platform,
      packageId: matchedPackage?.id || matchedPackage?._id,
      packageName,
      packagePrice,
      selectedAddOns,
      couponCode: validCouponCode,
      discountAmount,
      subtotal,
      totalAmount,
      currency: 'USD',
      orderStatus: 'Pending Payment',
      paymentStatus: 'Pending',
      orderToken,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const insertResult = await ordersCol.insertOne(orderRecord);
    const orderId = insertResult.insertedId;

    // 8. Log initial order activity event
    const activityCol = await getCollection('order_activity');
    await activityCol.insertOne({
      orderId,
      orderNumber,
      type: 'order_created',
      description: `Order #${orderNumber} created for ${service.name} (${packageName}) by ${customerInfo.name}. Total: $${totalAmount.toLocaleString()} USD. Awaiting payment checkout.`,
      actor: 'system',
      timestamp: new Date().toISOString(),
    });

    // 9. Payment Provider Checkout Creation
    const provider = getPaymentProvider();
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
    const successUrl = `${siteUrl}/orders/${orderId}?token=${orderToken}&payment=success`;
    const cancelUrl = `${siteUrl}/services/${service.slug}?order_id=${orderId}&payment=cancelled`;

    if (provider.isConfigured()) {
      const checkoutSession = await provider.createCheckoutSession({
        orderId,
        orderNumber,
        customerEmail: customerInfo.email,
        customerName: customerInfo.name,
        serviceName: service.name,
        packageName,
        amount: totalAmount,
        currency: 'USD',
        successUrl,
        cancelUrl,
        metadata: {
          orderToken,
        },
      });

      // Update order with Stripe Session ID
      await ordersCol.updateOne(
        { _id: orderId },
        {
          $set: {
            stripeSessionId: checkoutSession.sessionId,
            paymentProvider: 'stripe',
          },
        }
      );

      return NextResponse.json({
        success: true,
        orderId,
        orderNumber,
        orderToken,
        totalAmount,
        checkoutUrl: checkoutSession.checkoutUrl,
        paymentConfigured: true,
      });
    }

    // If Stripe credentials are not configured, handle strictly as requested:
    // "If payment credentials are not configured, show an appropriate unavailable message instead of pretending payment succeeded."
    return NextResponse.json({
      success: true,
      paymentConfigured: false,
      orderId,
      orderNumber,
      orderToken,
      totalAmount,
      message:
        'Stripe payment gateway credentials are not yet configured for direct card processing on this environment. Your order #' +
        orderNumber +
        ' has been saved in Pending status. Please contact our team at contact@mauliweb.co with your Order ID to complete invoice payment.',
    }, { status: 200 });
  } catch (err: any) {
    console.error('Checkout error:', err);
    return NextResponse.json(
      { error: err.message || 'Failed to initiate purchase checkout' },
      { status: 500 }
    );
  }
}
