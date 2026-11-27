'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Order, OrderActivity } from '@/lib/types';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { formatDate } from '@/lib/utils';
import {
  CheckCircle2,
  Clock,
  Send,
  MessageSquare,
  ShieldCheck,
  Layers,
  Sparkles,
  ExternalLink,
  Receipt,
  AlertCircle,
} from 'lucide-react';

interface OrderTrackingPortalProps {
  initialOrder: Order;
  initialActivities: OrderActivity[];
  orderToken: string;
}

export const OrderTrackingPortal: React.FC<OrderTrackingPortalProps> = ({
  initialOrder,
  initialActivities,
  orderToken,
}) => {
  const [order, setOrder] = useState<Order>(initialOrder);
  const [activities, setActivities] = useState<OrderActivity[]>(initialActivities);
  const [newMessage, setNewMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    setSending(true);
    try {
      const res = await fetch(`/api/orders/${order._id || order.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderToken,
          customerMessage: newMessage.trim(),
        }),
      });

      if (res.ok) {
        setSentSuccess(true);
        const newMsgObj = {
          sender: 'customer' as const,
          message: newMessage.trim(),
          timestamp: new Date().toISOString(),
        };
        setOrder((prev) => ({
          ...prev,
          customerMessages: [...(prev.customerMessages || []), newMsgObj],
        }));
        setActivities((prev) => [
          ...prev,
          {
            id: 'act_' + Date.now(),
            orderId: order._id || order.id || '',
            orderNumber: order.orderNumber,
            type: 'customer_message',
            description: `You submitted additional project information: "${newMessage.trim().slice(0, 80)}..."`,
            actor: 'customer',
            timestamp: new Date().toISOString(),
          },
        ]);
        setNewMessage('');
        setTimeout(() => setSentSuccess(false), 4000);
      }
    } catch (err) {
      console.error('Failed to submit message:', err);
    } finally {
      setSending(false);
    }
  };

  const statusProgressSteps = [
    { label: 'Order Placed', active: true },
    {
      label: 'Payment Verified',
      active: order.paymentStatus === 'Completed' || order.orderStatus !== 'Pending Payment',
    },
    {
      label: 'In Production',
      active: ['In Progress', 'Awaiting Client Feedback', 'Revision Requested', 'Completed'].includes(
        order.orderStatus
      ),
    },
    {
      label: 'Review & Feedback',
      active: ['Awaiting Client Feedback', 'Revision Requested', 'Completed'].includes(
        order.orderStatus
      ),
    },
    {
      label: 'Delivered & Complete',
      active: order.orderStatus === 'Completed',
    },
  ];

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      
      {/* Header Banner */}
      <div className="bg-navy rounded-2xl p-8 text-white shadow-premium flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs">
            <span className="font-mono text-sky font-bold">Order #{order.orderNumber}</span>
            <span className="text-white/40">&bull;</span>
            <span className="text-slate-300">{formatDate(order.createdAt)}</span>
          </div>

          <h1 className="font-heading font-black text-2xl sm:text-3xl text-white">
            {order.serviceName}
          </h1>

          <p className="text-xs sm:text-sm text-slate-300">
            Selected Tier: <strong className="text-white">{order.packageName}</strong> &bull; Platform: <strong className="text-white">{order.platform}</strong>
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <div className="px-4 py-2 rounded-xl bg-white/10 border border-white/15 text-center">
            <span className="text-[10px] text-slate-400 uppercase font-bold block">Status</span>
            <span className="text-sm font-bold text-sky">{order.orderStatus}</span>
          </div>
          <div className="px-4 py-2 rounded-xl bg-white/10 border border-white/15 text-center">
            <span className="text-[10px] text-slate-400 uppercase font-bold block">Payment</span>
            <span
              className={`text-sm font-bold ${
                order.paymentStatus === 'Completed' ? 'text-emerald-400' : 'text-amber-400'
              }`}
            >
              {order.paymentStatus}
            </span>
          </div>
        </div>
      </div>

      {/* Progress Stepper */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm">
        <h3 className="font-heading font-black text-lg text-navy mb-6">
          Project Milestone Lifecycle
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          {statusProgressSteps.map((step, idx) => (
            <div key={idx} className="flex flex-col items-center text-center space-y-2">
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs transition-colors ${
                  step.active
                    ? 'bg-royal text-white shadow-md shadow-royal/30'
                    : 'bg-slate-100 text-slate-400'
                }`}
              >
                {step.active ? <CheckCircle2 className="w-5 h-5" /> : idx + 1}
              </div>
              <span className={`text-xs font-semibold ${step.active ? 'text-navy' : 'text-slate-400'}`}>
                {step.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Grid: Details + Timeline + Communication */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left: Project Details & Requirements */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Customer Requirements Submitted */}
          <div className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 shadow-sm space-y-4">
            <h3 className="font-heading font-black text-lg text-navy pb-3 border-b border-slate-100">
              Submitted Project Specifications
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <span className="font-bold text-slate-400 uppercase tracking-wider block">Project Vision:</span>
                <p className="p-3 rounded-lg bg-lightBg border border-slate-100 text-slate-700 leading-relaxed mt-1">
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
                  <span className="font-bold text-slate-400 uppercase tracking-wider block">Special Notes & Drive Assets:</span>
                  <span className="text-slate-700 mt-0.5 block">{order.customerInfo.specialRequirements}</span>
                </div>
              )}
            </div>
          </div>

          {/* Interactive Customer Message Box */}
          <div className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 shadow-sm space-y-4">
            <h3 className="font-heading font-black text-lg text-navy pb-3 border-b border-slate-100 flex items-center justify-between">
              <span>Submit Project Requirements / Assets</span>
              <MessageSquare className="w-4 h-4 text-royal" />
            </h3>

            {sentSuccess && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Your notes have been recorded and sent to our senior agency architects!</span>
              </div>
            )}

            <form onSubmit={handleSendMessage} className="space-y-3">
              <textarea
                rows={3}
                required
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Share additional asset links (Google Drive, Figma, brand guidelines), questions, or instructions..."
                className="w-full p-3.5 rounded-lg border border-slate-200 text-xs text-navy focus:outline-none focus:ring-2 focus:ring-royal/30"
              />

              <div className="flex justify-end">
                <Button type="submit" variant="primary" size="sm" isLoading={sending}>
                  <Send className="w-3.5 h-3.5 mr-1.5" />
                  <span>Send Requirement Update</span>
                </Button>
              </div>
            </form>
          </div>

        </div>

        {/* Right: Order Financial Summary & Timeline */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Financial Breakdown */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
            <h3 className="font-heading font-black text-base text-navy pb-2 border-b border-slate-100 flex items-center justify-between">
              <span>Invoice Breakdown</span>
              <Receipt className="w-4 h-4 text-slate-400" />
            </h3>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>{order.packageName}</span>
                <span className="font-mono">${order.packagePrice?.toLocaleString()} USD</span>
              </div>

              {order.selectedAddOns?.map((addon) => (
                <div key={addon.id} className="flex justify-between text-slate-500">
                  <span className="truncate pr-2">+ {addon.name}</span>
                  <span className="font-mono">+${addon.price}</span>
                </div>
              ))}

              {order.discountAmount > 0 && (
                <div className="flex justify-between text-emerald-600 font-semibold pt-1 border-t border-slate-100">
                  <span>Coupon ({order.couponCode})</span>
                  <span className="font-mono">-${order.discountAmount.toLocaleString()} USD</span>
                </div>
              )}

              <div className="flex justify-between text-sm font-black text-navy pt-2 border-t border-slate-200">
                <span>Total Amount:</span>
                <span className="font-mono">${order.totalAmount?.toLocaleString()} USD</span>
              </div>
            </div>

            <div className="pt-2 text-[11px] text-slate-400 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>Includes 30 days post-launch technical warranty</span>
            </div>
          </div>

          {/* Activity Timeline */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
            <h3 className="font-heading font-black text-base text-navy pb-2 border-b border-slate-100 flex items-center justify-between">
              <span>Order Activity Log</span>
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
