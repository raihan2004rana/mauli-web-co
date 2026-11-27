import React from 'react';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { getCollection } from '@/lib/db';
import { ensureDbSeeded } from '@/lib/seed';
import { Order, OrderActivity } from '@/lib/types';
import { OrderTrackingPortal } from '@/components/orders/OrderTrackingPortal';

interface OrderPageProps {
  params: { orderId: string };
  searchParams?: { token?: string };
}

export async function generateMetadata({ params }: OrderPageProps): Promise<Metadata> {
  return {
    title: `Order Tracking | MAULI WEB CO.`,
    description: 'Track the real-time progress and milestones of your purchased web development service.',
  };
}

export default async function OrderDetailPage({ params, searchParams }: OrderPageProps) {
  await ensureDbSeeded();
  const orderId = params.orderId;
  const token = searchParams?.token;

  const ordersCol = await getCollection('orders');
  let order = (await ordersCol.findOne({ _id: orderId })) as Order | null;
  if (!order) {
    order = (await ordersCol.findOne({ orderNumber: orderId })) as Order | null;
  }

  if (!order) {
    notFound();
  }

  // Security check: Customer must provide the valid orderToken
  if (token && order.orderToken !== token) {
    return (
      <div className="pt-32 pb-24 text-center max-w-md mx-auto px-4 space-y-4">
        <h2 className="font-heading font-black text-2xl text-navy">Unauthorized Order Access</h2>
        <p className="text-xs text-slate-600">
          The security access token provided does not match this order. Please check your order confirmation link or contact contact@mauliweb.co.
        </p>
      </div>
    );
  }

  // Fetch timeline activities
  const activityCol = await getCollection('order_activity');
  const activities = (await activityCol.find(
    { orderId: order._id || order.id },
    { sort: { timestamp: 1 } }
  )) as OrderActivity[];

  return (
    <div className="pt-28 pb-24 bg-lightBg min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <OrderTrackingPortal
          initialOrder={order}
          initialActivities={activities}
          orderToken={token || order.orderToken}
        />
      </div>
    </div>
  );
}
