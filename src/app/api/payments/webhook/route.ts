import { NextRequest, NextResponse } from 'next/server';
import { getCollection } from '@/lib/db';
import { ensureDbSeeded } from '@/lib/seed';
import { getPaymentProvider } from '@/lib/payments';

export async function POST(req: NextRequest) {
  try {
    await ensureDbSeeded();
    const signature = req.headers.get('stripe-signature');

    if (!signature) {
      return NextResponse.json({ error: 'Missing stripe-signature header' }, { status: 400 });
    }

    const rawBody = await req.text();
    const provider = getPaymentProvider();
    const result = await provider.verifyWebhook(rawBody, signature);

    if (!result.isValid) {
      console.warn('Stripe webhook verification rejected:', result.error);
      return NextResponse.json({ error: result.error || 'Webhook verification failed' }, { status: 400 });
    }

    const { orderId, orderNumber, transactionId, amountPaid, status, eventType } = result;

    if (!orderId) {
      // Not an order-related webhook event
      return NextResponse.json({ received: true, ignored: true });
    }

    const ordersCol = await getCollection('orders');
    const order = await ordersCol.findOne({ _id: orderId });

    if (!order) {
      return NextResponse.json({ error: 'Referenced order not found' }, { status: 404 });
    }

    const activityCol = await getCollection('order_activity');
    const paymentsCol = await getCollection('payments');

    // Duplicate webhook protection / Idempotency check
    if (order.paymentStatus === 'Completed' && status === 'succeeded') {
      return NextResponse.json({ received: true, duplicate: true });
    }

    if (status === 'succeeded') {
      // 1. Update order
      await ordersCol.updateOne(
        { _id: orderId },
        {
          $set: {
            paymentStatus: 'Completed',
            orderStatus: 'Paid',
            paymentIntentId: transactionId,
          },
        }
      );

      // 2. Insert transaction record into payments collection
      await paymentsCol.insertOne({
        orderId,
        orderNumber: order.orderNumber,
        provider: 'stripe',
        transactionId: transactionId || 'stripe_' + Date.now(),
        amount: amountPaid || order.totalAmount,
        currency: 'USD',
        status: 'succeeded',
        metadata: {
          eventType,
        },
        createdAt: new Date().toISOString(),
      });

      // 3. Log timeline activity
      await activityCol.insertOne({
        orderId,
        orderNumber: order.orderNumber,
        type: 'payment_verified',
        description: `Payment verified via Stripe ($${(amountPaid || order.totalAmount).toLocaleString()} USD). Order status changed to Paid.`,
        actor: 'system',
        timestamp: new Date().toISOString(),
      });

      // 4. Increment coupon usage if used
      if (order.couponCode) {
        const couponsCol = await getCollection('coupons');
        const coupon = await couponsCol.findOne({ code: order.couponCode });
        if (coupon) {
          await couponsCol.updateOne(
            { _id: coupon._id || coupon.id },
            { $set: { currentUsage: (coupon.currentUsage || 0) + 1 } }
          );
        }
      }
    } else if (status === 'failed') {
      await ordersCol.updateOne(
        { _id: orderId },
        {
          $set: {
            paymentStatus: 'Failed',
          },
        }
      );

      await activityCol.insertOne({
        orderId,
        orderNumber: order.orderNumber,
        type: 'payment_failed',
        description: `Stripe checkout or payment intent failed for Order #${order.orderNumber}.`,
        actor: 'system',
        timestamp: new Date().toISOString(),
      });
    } else if (status === 'refunded') {
      await ordersCol.updateOne(
        { _id: orderId },
        {
          $set: {
            paymentStatus: 'Refunded',
            orderStatus: 'Refunded',
          },
        }
      );

      await activityCol.insertOne({
        orderId,
        orderNumber: order.orderNumber,
        type: 'refund_recorded',
        description: `Payment refund processed for Order #${order.orderNumber}.`,
        actor: 'system',
        timestamp: new Date().toISOString(),
      });
    }

    return NextResponse.json({ received: true, status });
  } catch (err: any) {
    console.error('Webhook error:', err);
    return NextResponse.json({ error: 'Server error processing webhook' }, { status: 500 });
  }
}
