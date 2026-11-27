'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Order, OrderStatus } from '@/lib/types';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { formatDate } from '@/lib/utils';
import {
  ShoppingBag,
  Search,
  CheckCircle2,
  Clock,
  Eye,
  ExternalLink,
  DollarSign,
  User,
  Filter,
} from 'lucide-react';

const ORDER_STATUSES: OrderStatus[] = [
  'Pending Payment',
  'Paid',
  'Under Review',
  'In Progress',
  'Awaiting Client Feedback',
  'Revision Requested',
  'Completed',
  'Cancelled',
  'Refunded',
];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<string>('All');
  const [search, setSearch] = useState('');

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/orders');
      const data = await res.json();
      if (data.orders) {
        setOrders(data.orders);
      }
    } catch (err) {
      console.error('Failed to load orders:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId: string, newStatus: OrderStatus) => {
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderStatus: newStatus }),
      });
      if (res.ok) {
        setOrders((prev) =>
          prev.map((o) => ((o._id === orderId || o.id === orderId) ? { ...o, orderStatus: newStatus } : o))
        );
      }
    } catch (err) {
      console.error('Failed to update order status:', err);
    }
  };

  const filtered = orders.filter((order) => {
    if (activeTab !== 'All' && order.orderStatus !== activeTab) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        order.orderNumber.toLowerCase().includes(q) ||
        order.customerInfo.name.toLowerCase().includes(q) ||
        order.customerInfo.email.toLowerCase().includes(q) ||
        order.serviceName.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const totalRevenue = orders
    .filter((o) => o.paymentStatus === 'Completed')
    .reduce((sum, o) => sum + (o.totalAmount || 0), 0);

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-black text-2xl sm:text-3xl text-navy">
            Orders & Production Lifecycle
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Track paid customer orders, monitor delivery timelines, and manage project deliverables.
          </p>
        </div>

        <div className="flex items-center gap-4 bg-white px-4 py-2.5 rounded-xl border border-slate-200 shadow-sm">
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Verified Revenue</span>
            <span className="font-heading font-black text-lg text-emerald-700">
              ${totalRevenue.toLocaleString()} USD
            </span>
          </div>
        </div>
      </div>

      {/* Filter Tabs & Search */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
          {['All', ...ORDER_STATUSES].map((status) => {
            const count = status === 'All' ? orders.length : orders.filter((o) => o.orderStatus === status).length;
            return (
              <button
                key={status}
                onClick={() => setActiveTab(status)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5 ${
                  activeTab === status
                    ? 'bg-navy text-white shadow-sm'
                    : 'bg-lightBg text-slate-600 hover:bg-slate-100 hover:text-navy'
                }`}
              >
                <span>{status}</span>
                <span className="text-[10px] bg-black/10 px-1.5 py-0.2 rounded-full font-mono">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by order #, client, email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-9 pl-9 pr-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-royal/30 text-navy"
          />
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase tracking-wider font-bold">
                <th className="py-3.5 px-4">Order #</th>
                <th className="py-3.5 px-4">Customer</th>
                <th className="py-3.5 px-4">Service & Package</th>
                <th className="py-3.5 px-4">Amount</th>
                <th className="py-3.5 px-4">Payment</th>
                <th className="py-3.5 px-4">Order Status</th>
                <th className="py-3.5 px-4">Date</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-slate-400">
                    Loading orders...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-slate-400">
                    No orders found matching this filter view.
                  </td>
                </tr>
              ) : (
                filtered.map((order) => (
                  <tr key={order._id || order.id} className="hover:bg-slate-50/70 transition-colors">
                    
                    {/* Order ID */}
                    <td className="py-3.5 px-4">
                      <span className="font-mono font-bold text-navy block text-xs">
                        {order.orderNumber}
                      </span>
                    </td>

                    {/* Customer */}
                    <td className="py-3.5 px-4">
                      <div>
                        <span className="font-bold text-navy block text-sm">{order.customerInfo.name}</span>
                        <span className="text-[11px] text-slate-400 block">{order.customerInfo.email}</span>
                        {order.customerInfo.company && (
                          <span className="text-[10px] text-slate-400 block font-medium">
                            {order.customerInfo.company}
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Service & Package */}
                    <td className="py-3.5 px-4">
                      <div>
                        <span className="font-bold text-slate-800 block">{order.serviceName}</span>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <Badge platform={order.platform} size="sm" />
                          <span className="text-[10px] text-slate-500 font-medium">{order.packageName}</span>
                        </div>
                      </div>
                    </td>

                    {/* Total Amount */}
                    <td className="py-3.5 px-4 font-mono font-black text-navy text-sm">
                      ${order.totalAmount?.toLocaleString()} USD
                    </td>

                    {/* Payment Status */}
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-bold text-[11px] ${
                          order.paymentStatus === 'Completed'
                            ? 'bg-emerald-100 text-emerald-800'
                            : order.paymentStatus === 'Failed'
                            ? 'bg-rose-100 text-rose-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            order.paymentStatus === 'Completed' ? 'bg-emerald-600' : 'bg-amber-600'
                          }`}
                        />
                        <span>{order.paymentStatus}</span>
                      </span>
                    </td>

                    {/* Order Status Select */}
                    <td className="py-3.5 px-4">
                      <select
                        value={order.orderStatus}
                        onChange={(e) =>
                          handleStatusChange(order._id || order.id || '', e.target.value as OrderStatus)
                        }
                        className="h-8 px-2 rounded-lg font-bold text-xs border border-slate-200 bg-white text-navy cursor-pointer focus:outline-none focus:ring-2 focus:ring-royal/30"
                      >
                        {ORDER_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>

                    {/* Date */}
                    <td className="py-3.5 px-4 text-slate-400 whitespace-nowrap">
                      {formatDate(order.createdAt)}
                    </td>

                    {/* Actions */}
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/orders/${order._id || order.id}`}
                          className="px-2.5 py-1 rounded-lg bg-lightBg hover:bg-slate-200 text-navy font-bold text-xs inline-flex items-center gap-1 transition-colors"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Manage</span>
                        </Link>
                      </div>
                    </td>

                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
