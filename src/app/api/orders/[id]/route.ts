import { NextRequest, NextResponse } from 'next/server';
import { getCollection } from '@/lib/db';
import { getAdminSession } from '@/lib/auth';
import { ensureDbSeeded } from '@/lib/seed';

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await ensureDbSeeded();
    const id = params.id;
    const { searchParams } = new URL(req.url);
    const token = searchParams.get('token');

    const ordersCol = await getCollection('orders');
    let order = await ordersCol.findOne({ _id: id });
    if (!order) {
      order = await ordersCol.findOne({ orderNumber: id });
    }

    if (!order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }

    // Security check: Must be authenticated admin OR have matching orderToken
    const session = await getAdminSession();
    const isAuthorized = Boolean(session) || (token && order.orderToken === token);

    if (!isAuthorized) {
      return NextResponse.json(
        { error: 'Unauthorized access. Valid customer order token required.' },
        { status: 401 }
      );
    }

    // Fetch timeline activity
    const activityCol = await getCollection('order_activity');
    const activities = await activityCol.find(
      { orderId: order._id || order.id },
      { sort: { timestamp: 1 } }
    );

    return NextResponse.json({ success: true, order, activities });
  } catch (err: any) {
    return NextResponse.json({ error: 'Failed to retrieve order' }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await ensureDbSeeded();
    const id = params.id;
    const body = await req.json();

    const ordersCol = await getCollection('orders');
    let order = await ordersCol.findOne({ _id: id });
    if (!order) {
      order = await ordersCol.findOne({ orderNumber: id });
    }

    if (!order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }

    const session = await getAdminSession();
    const activityCol = await getCollection('order_activity');

    // Admin updates: status, admin notes
    if (session) {
      const updates: Record<string, any> = {};
      const newStatus = body.orderStatus || body.status;
      if (newStatus && newStatus !== order.orderStatus) {
        updates.orderStatus = newStatus;
        await activityCol.insertOne({
          orderId: order._id || order.id,
          orderNumber: order.orderNumber,
          type: 'status_change',
          description: `Order status changed from "${order.orderStatus}" to "${newStatus}" by Administrator.`,
          actor: 'admin',
          timestamp: new Date().toISOString(),
        });
      }

      const notes = body.internalAdminNotes !== undefined ? body.internalAdminNotes : body.adminNotes;
      if (notes !== undefined) {
        updates.internalAdminNotes = notes;
      }

      if (body.recordRefund) {
        updates.paymentStatus = 'Refunded';
        updates.orderStatus = 'Refunded';
        await activityCol.insertOne({
          orderId: order._id || order.id,
          orderNumber: order.orderNumber,
          type: 'refund_recorded',
          description: `Administrator recorded manual refund of $${order.totalAmount.toLocaleString()} USD.`,
          actor: 'admin',
          timestamp: new Date().toISOString(),
        });
      }

      if (Object.keys(updates).length > 0) {
        await ordersCol.updateOne({ _id: order._id || order.id }, { $set: updates });
      }

      const updated = await ordersCol.findOne({ _id: order._id || order.id });
      if (updated) {
        (updated as any).status = updated.orderStatus;
      }
      return NextResponse.json({ success: true, order: updated });
    }

    // Customer message update with token
    const token = body.orderToken || body.token;
    const clientMsg = (body.customerMessage || body.message || '').trim();
    if (token && order.orderToken === token && clientMsg) {
      const messages = order.customerMessages || [];
      const newMsg = {
        sender: 'customer' as const,
        message: clientMsg,
        timestamp: new Date().toISOString(),
      };
      messages.push(newMsg);

      await ordersCol.updateOne(
        { _id: order._id || order.id },
        { $set: { customerMessages: messages } }
      );

      await activityCol.insertOne({
        orderId: order._id || order.id,
        orderNumber: order.orderNumber,
        type: 'customer_message',
        description: `Customer submitted additional project requirement/message: "${clientMsg.slice(0, 100)}..."`,
        actor: 'customer',
        timestamp: new Date().toISOString(),
      });

      return NextResponse.json({ success: true, message: 'Message recorded' });
    }

    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  } catch (err: any) {
    return NextResponse.json({ error: 'Failed to update order' }, { status: 500 });
  }
}

export async function POST(req: NextRequest, context: { params: { id: string } }) {
  return PATCH(req, context);
}
