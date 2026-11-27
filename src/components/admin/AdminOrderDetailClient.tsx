'use client';

import React, { useState } from 'react';
import { Order, OrderActivity, OrderStatus } from '@/lib/types';
import { Button } from '@/components/ui/Button';
import { formatDate } from '@/lib/utils';
import {
  CheckCircle2,
  Clock,
  Save,
  RotateCcw,
  Receipt,
  User,
  Building,
  Mail,
  ExternalLink,
  MessageSquare,
  AlertCircle,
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

interface AdminOrderDetailClientProps {
  order: Order;
  initialActivities: OrderActivity[];
}

export const AdminOrderDetailClient: React.FC<AdminOrderDetailClientProps> = ({
  order: initialOrder,
  initialActivities,
}) => {
  const [order, setOrder] = useState<Order>(initialOrder);
  const [activities, setActivities] = useState<OrderActivity[]>(initialActivities);
  const [status, setStatus] = useState<OrderStatus>(order.orderStatus);
  const [notes, setNotes] = useState(order.internalAdminNotes || '');
  const [savingNotes, setSavingNotes] = useState(false);
  const [savingStatus, setSavingStatus] = useState(false);
  const [refundPrompt, setRefundPrompt] = useState(false);
  const [refundLoading, setRefundLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleUpdateStatus = async () => {
    setSavingStatus(true);
    try {
      const res = await fetch(`/api/orders/${order._id || order.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderStatus: status }),
      });
      if (res.ok) {
        setOrder((prev) => ({ ...prev, orderStatus: status }));
        setSuccessMsg(`Status updated to "${status}"`);
        setTimeout(() => setSuccessMsg(null), 3000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSavingStatus(false);
    }
  };

  const handleSaveNotes = async () => {
    setSavingNotes(true);
    try {
      const res = await fetch(`/api/orders/${order._id || order.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ internalAdminNotes: notes }),
      });
      if (res.ok) {
        setOrder((prev) => ({ ...prev, internalAdminNotes: notes }));
        setSuccessMsg('Admin internal notes saved successfully');
        setTimeout(() => setSuccessMsg(null), 3000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSavingNotes(false);
    }
  };

  const handleProcessRefund = async () => {
    if (!confirm('Are you sure you want to record a refund for this order?')) return;
    setRefundLoading(true);
    try {
      const res = await fetch(`/api/orders/${order._id || order.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ recordRefund: true }),
      });
      if (res.ok) {
        const data = await res.json();
        setOrder(data.order);
        setStatus('Refunded');
        setRefundPrompt(false);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setRefundLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {successMsg && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Production Lifecycle Action Bar */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
              Update Order Production Stage:
            </span>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as OrderStatus)}
              className="h-10 px-3 rounded-lg border border-slate-200 text-xs font-bold text-navy bg-white"
            >
              {ORDER_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>
          <Button
            onClick={handleUpdateStatus}
            variant="primary"
            size="md"
            isLoading={savingStatus}
            className="mt-4 md:mt-5"
          >
            <span>Update Stage</span>
          </Button>
        </div>

        <div className="flex items-center gap-3">
          {order.paymentStatus === 'Completed' && order.orderStatus !== 'Refunded' && (
            <Button
              onClick={handleProcessRefund}
              variant="outline"
              size="sm"
              isLoading={refundLoading}
              className="text-rose-600 border-rose-200 hover:bg-rose-50"
            >
              <RotateCcw className="w-3.5 h-3.5 mr-1.5" />
              <span>Record Refund</span>
            </Button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Requirements & Communication */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Customer Specs */}
          <div className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 shadow-sm space-y-4">
            <h3 className="font-heading font-black text-lg text-navy pb-3 border-b border-slate-100 flex items-center justify-between">
              <span>Customer Requirements & Scope</span>
              <User className="w-4 h-4 text-slate-400" />
            </h3>

            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-4 p-3 rounded-lg bg-lightBg border border-slate-100">
                <div>
                  <span className="text-slate-400 block font-bold">Client Name</span>
                  <span className="font-bold text-navy text-sm mt-0.5 block">{order.customerInfo.name}</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-bold">Client Email</span>
                  <a href={`mailto:${order.customerInfo.email}`} className="font-bold text-royal text-sm mt-0.5 block hover:underline">
                    {order.customerInfo.email}
                  </a>
                </div>
              </div>

              <div>
                <span className="font-bold text-slate-400 uppercase tracking-wider block">Project Description:</span>
                <p className="p-3.5 rounded-lg bg-lightBg border border-slate-100 text-slate-700 leading-relaxed mt-1 font-sans">
                  {order.customerInfo.projectDescription}
                </p>
              </div>

              {order.customerInfo.existingUrl && (
                <div>
                  <span className="font-bold text-slate-400 uppercase tracking-wider block">Existing Website:</span>
                  <a
                    href={order.customerInfo.existingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-royal font-bold hover:underline inline-flex items-center gap-1 mt-0.5"
                  >
                    <span>{order.customerInfo.existingUrl}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}

              {order.customerInfo.referenceWebsites && (
                <div>
                  <span className="font-bold text-slate-400 uppercase tracking-wider block">Design References:</span>
                  <span className="text-slate-700 mt-0.5 block">{order.customerInfo.referenceWebsites}</span>
                </div>
              )}

              {order.customerInfo.specialRequirements && (
                <div>
                  <span className="font-bold text-slate-400 uppercase tracking-wider block">Special Asset Links / Requirements:</span>
                  <span className="text-slate-700 mt-0.5 block">{order.customerInfo.specialRequirements}</span>
                </div>
              )}
            </div>
          </div>

          {/* Customer Messages History */}
          {order.customerMessages && order.customerMessages.length > 0 && (
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 shadow-sm space-y-4">
              <h3 className="font-heading font-black text-lg text-navy pb-3 border-b border-slate-100 flex items-center justify-between">
                <span>Customer Asset Updates & Messages</span>
                <MessageSquare className="w-4 h-4 text-royal" />
              </h3>

              <div className="space-y-3">
                {order.customerMessages.map((msg, i) => (
                  <div key={i} className="p-3.5 rounded-xl bg-blue-50/50 border border-blue-100 text-xs text-slate-700 space-y-1">
                    <div className="flex items-center justify-between text-slate-400 text-[10px] font-mono">
                      <span>Customer Update</span>
                      <span>{formatDate(msg.timestamp)}</span>
                    </div>
                    <p className="leading-relaxed font-sans">{msg.message}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Internal Admin Notes */}
          <div className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 shadow-sm space-y-3">
            <h3 className="font-heading font-black text-lg text-navy pb-3 border-b border-slate-100">
              Internal Agency Production Notes
            </h3>
            <textarea
              rows={4}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Record staging links, Figma draft URLs, client feedback summaries, or designer assignments..."
              className="w-full p-3.5 rounded-lg border border-slate-200 text-xs text-navy focus:outline-none focus:ring-2 focus:ring-royal/30"
            />
            <div className="flex justify-end">
              <Button onClick={handleSaveNotes} variant="primary" size="sm" isLoading={savingNotes}>
                <Save className="w-3.5 h-3.5 mr-1.5" />
                <span>Save Internal Notes</span>
              </Button>
            </div>
          </div>

        </div>

        {/* Right Column: Financial Breakdown & Activity Log */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Invoice Summary */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
            <h3 className="font-heading font-black text-base text-navy pb-2 border-b border-slate-100 flex items-center justify-between">
              <span>Financial & Deliverables</span>
              <Receipt className="w-4 h-4 text-slate-400" />
            </h3>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>{order.packageName}</span>
                <span className="font-mono">${order.packagePrice?.toLocaleString()} USD</span>
              </div>

              {order.selectedAddOns?.map((a) => (
                <div key={a.id} className="flex justify-between text-slate-500">
                  <span className="truncate pr-2">+ {a.name}</span>
                  <span className="font-mono">+${a.price}</span>
                </div>
              ))}

              {order.discountAmount > 0 && (
                <div className="flex justify-between text-emerald-600 font-semibold pt-1 border-t border-slate-100">
                  <span>Coupon Discount ({order.couponCode})</span>
                  <span className="font-mono">-${order.discountAmount.toLocaleString()} USD</span>
                </div>
              )}

              <div className="flex justify-between text-base font-black text-navy pt-2 border-t border-slate-200">
                <span>Total Amount:</span>
                <span className="font-mono">${order.totalAmount?.toLocaleString()} USD</span>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 space-y-1 text-xs">
              <div className="flex justify-between text-slate-500">
                <span>Payment Status:</span>
                <span className="font-bold text-navy">{order.paymentStatus}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Payment Gateway:</span>
                <span className="font-bold text-navy font-mono uppercase">{order.paymentProvider || 'Stripe'}</span>
              </div>
              {order.paymentIntentId && (
                <div className="flex justify-between text-slate-500">
                  <span>Transaction ID:</span>
                  <span className="font-mono text-[10px] text-slate-400 truncate max-w-[150px]">
                    {order.paymentIntentId}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Activity Timeline Log */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
            <h3 className="font-heading font-black text-base text-navy pb-2 border-b border-slate-100 flex items-center justify-between">
              <span>Timeline Log</span>
              <Clock className="w-4 h-4 text-slate-400" />
            </h3>

            <div className="space-y-3">
              {activities.map((act, i) => (
                <div key={i} className="flex items-start gap-3 text-xs">
                  <div className="w-2 h-2 rounded-full bg-royal mt-1.5 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-slate-700 leading-snug">{act.description}</p>
                    <span className="text-[10px] text-slate-400 font-mono mt-0.5 block">
                      {formatDate(act.timestamp)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
