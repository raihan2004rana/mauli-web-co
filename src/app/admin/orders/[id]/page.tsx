import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getCollection } from '@/lib/db';
import { ensureDbSeeded } from '@/lib/seed';
import { Order, OrderActivity } from '@/lib/types';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { formatDate } from '@/lib/utils';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  ExternalLink,
  ShieldCheck,
  Receipt,
  User,
  MessageSquare,
  AlertCircle,
} from 'lucide-react';
import { AdminOrderDetailClient } from '@/components/admin/AdminOrderDetailClient';

export default async function AdminOrderDetailPage({ params }: { params: { id: string } }) {
  await ensureDbSeeded();
  const id = params.id;

  const ordersCol = await getCollection('orders');
  let order = (await ordersCol.findOne({ _id: id })) as Order | null;
  if (!order) {
    order = (await ordersCol.findOne({ orderNumber: id })) as Order | null;
  }

  if (!order) {
    notFound();
  }

  const activityCol = await getCollection('order_activity');
  const activities = (await activityCol.find(
    { orderId: order._id || order.id },
    { sort: { timestamp: -1 } }
  )) as OrderActivity[];

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      <div>
        <Link
          href="/admin/orders"
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-navy transition-colors mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Orders List</span>
        </Link>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-mono text-sm font-bold text-royal">Order #{order.orderNumber}</span>
              <Badge platform={order.platform} size="sm" />
            </div>
            <h1 className="font-heading font-black text-2xl sm:text-3xl text-navy">
              {order.serviceName} ({order.packageName})
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href={`/orders/${order._id || order.id}?token=${order.orderToken}`}
              target="_blank"
              className="px-4 py-2 rounded-lg bg-lightBg hover:bg-slate-200 text-navy font-bold text-xs inline-flex items-center gap-1.5 border border-slate-200 transition-colors"
            >
              <span>View Customer Portal</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      <AdminOrderDetailClient order={order} initialActivities={activities} />
    </div>
  );
}
