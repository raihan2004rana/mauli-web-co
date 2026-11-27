import { NextRequest, NextResponse } from 'next/server';
import { getCollection } from '@/lib/db';
import { getAdminSession } from '@/lib/auth';
import { ensureDbSeeded } from '@/lib/seed';

export async function GET(req: NextRequest) {
  try {
    await ensureDbSeeded();
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const status = searchParams.get('status');
    const search = searchParams.get('search');

    const filter: Record<string, any> = {};
    if (status && status !== 'All') {
      filter.orderStatus = status;
    }

    const ordersCol = await getCollection('orders');
    let orders = await ordersCol.find(filter, { sort: { createdAt: -1 } });

    if (search && search.trim()) {
      const q = search.toLowerCase();
      orders = orders.filter(
        (o: any) =>
          o.orderNumber?.toLowerCase().includes(q) ||
          o.customerInfo?.name?.toLowerCase().includes(q) ||
          o.customerInfo?.email?.toLowerCase().includes(q) ||
          o.serviceName?.toLowerCase().includes(q)
      );
    }

    return NextResponse.json({ success: true, orders });
  } catch (err: any) {
    return NextResponse.json({ error: 'Failed to retrieve orders' }, { status: 500 });
  }
}
