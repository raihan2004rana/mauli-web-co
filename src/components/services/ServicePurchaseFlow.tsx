'use client';

import React, { useState } from 'react';
import { ProductizedService, ServicePackage, ServiceAddOn } from '@/lib/types';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import {
  Check,
  CheckCircle2,
  Clock,
  Layers,
  Sparkles,
  ShoppingBag,
  Tag,
  ShieldCheck,
  AlertCircle,
  HelpCircle,
  ArrowRight,
  Lock,
} from 'lucide-react';

interface ServicePurchaseFlowProps {
  service: ProductizedService;
}

export const ServicePurchaseFlow: React.FC<ServicePurchaseFlowProps> = ({ service }) => {
  const packages = service.packages || [];
  const defaultPackage = packages.find((p) => p.tier === 'Professional') || packages[0];

  const [selectedTier, setSelectedTier] = useState<string>(defaultPackage?.tier || 'Professional');
  const [selectedAddOnIds, setSelectedAddOnIds] = useState<string[]>([]);
  const [couponCode, setCouponCode] = useState<string>('');
  const [couponDiscount, setCouponDiscount] = useState<number>(0);
  const [couponMessage, setCouponMessage] = useState<string | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);
  const [validatingCoupon, setValidatingCoupon] = useState<boolean>(false);

  // Customer Requirements Form State
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [existingUrl, setExistingUrl] = useState('');
  const [projectDescription, setProjectDescription] = useState('');
  const [referenceWebsites, setReferenceWebsites] = useState('');
  const [specialRequirements, setSpecialRequirements] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [orderNotice, setOrderNotice] = useState<any>(null);

  // Active package calculation
  const activePackage: ServicePackage | undefined =
    packages.find((p) => p.tier === selectedTier) || defaultPackage;

  const basePackagePrice = activePackage
    ? activePackage.salePrice || activePackage.price
    : service.salePrice || service.regularPrice;

  // Add-ons calculation
  const addOnsTotal = (service.addOns || [])
    .filter((addon) => selectedAddOnIds.includes(addon.id))
    .reduce((sum, item) => sum + item.price, 0);

  const subtotal = basePackagePrice + addOnsTotal;
  const finalTotal = Math.max(0, subtotal - couponDiscount);

  const toggleAddOn = (id: string) => {
    setSelectedAddOnIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return;
    setValidatingCoupon(true);
    setCouponError(null);
    setCouponMessage(null);

    try {
      const res = await fetch('/api/coupons/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: couponCode, subtotal }),
      });
      const data = await res.json();
      if (!res.ok || !data.valid) {
        throw new Error(data.error || 'Invalid coupon code');
      }

      setCouponDiscount(data.discountAmount);
      setCouponMessage(data.message);
    } catch (err: any) {
      setCouponDiscount(0);
      setCouponError(err.message || 'Invalid coupon');
    } finally {
      setValidatingCoupon(false);
    }
  };

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutError(null);
    setOrderNotice(null);
    setSubmitting(true);

    try {
      const payload = {
        serviceSlug: service.slug,
        packageTier: selectedTier,
        selectedAddOnIds,
        couponCode: couponDiscount > 0 ? couponCode : undefined,
        customerInfo: {
          name: fullName,
          email,
          company,
          existingUrl,
          projectDescription,
          preferredPlatform: service.platform,
          referenceWebsites,
          specialRequirements,
        },
      };

      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok) {
        if (data.checkoutUrl) {
          // Redirect to secure Stripe checkout
          window.location.href = data.checkoutUrl;
          return;
        }
        if (data.paymentConfigured === false) {
          // Stripe credentials not configured
          setOrderNotice(data);
          return;
        }
      }

      if (!res.ok) {
        throw new Error(data.error || 'Failed to initiate purchase checkout');
      }
    } catch (err: any) {
      setCheckoutError(err.message || 'An error occurred during checkout');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div id="purchase-flow" className="space-y-10 scroll-mt-24">
      
      {/* 1. Package Selection Cards */}
      <div className="space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-slate-200">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-royal">
              Step 1
            </span>
            <h3 className="font-heading font-black text-2xl text-navy">
              Select Your Project Scope Package
            </h3>
          </div>
          <span className="text-xs text-slate-500 font-medium hidden sm:inline">
            Direct online purchase with fixed pricing
          </span>
        </div>

        {packages.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {packages.map((pkg) => {
              const isSelected = selectedTier === pkg.tier;
              const pkgPrice = pkg.salePrice || pkg.price;
              const hasPkgDiscount = Boolean(pkg.salePrice && pkg.salePrice < pkg.price);

              return (
                <div
                  key={pkg.tier}
                  onClick={() => setSelectedTier(pkg.tier)}
                  className={`rounded-2xl p-6 border cursor-pointer transition-all flex flex-col justify-between ${
                    isSelected
                      ? 'border-royal bg-blue-50/40 ring-2 ring-royal/30 shadow-premium -translate-y-1'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-card'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        {pkg.tier} Tier
                      </span>
                      {isSelected && (
                        <span className="text-[10px] bg-royal text-white px-2 py-0.5 rounded-full font-bold">
                          Selected
                        </span>
                      )}
                    </div>

                    <h4 className="font-heading font-black text-xl text-navy mb-1">
                      {pkg.name}
                    </h4>

                    {/* Price */}
                    <div className="flex items-baseline gap-1.5 my-3 pb-3 border-b border-slate-100">
                      {hasPkgDiscount && (
                        <span className="text-xs text-slate-400 line-through">
                          ${pkg.price.toLocaleString()}
                        </span>
                      )}
                      <span className="font-heading font-black text-3xl text-navy">
                        ${pkgPrice.toLocaleString()}
                      </span>
                      <span className="text-xs text-slate-500 font-bold">USD</span>
                    </div>

                    {/* Scope details */}
                    <div className="space-y-1.5 text-xs text-slate-600 mb-4 font-medium">
                      <div className="flex items-center gap-2">
                        <Layers className="w-3.5 h-3.5 text-royal shrink-0" />
                        <span>Scope: <strong>{pkg.scopePages}</strong></span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-royal shrink-0" />
                        <span>Delivery: <strong>{pkg.deliveryTime}</strong></span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-3.5 h-3.5 text-royal shrink-0" />
                        <span>Revisions: <strong>{pkg.revisions}</strong></span>
                      </div>
                    </div>

                    {/* Features checklist */}
                    <div className="space-y-2 pt-2 border-t border-slate-100">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                        Included Deliverables:
                      </span>
                      <ul className="space-y-1.5">
                        {pkg.features.map((f, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs text-slate-700">
                            <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-4 mt-4 border-t border-slate-100">
                    <button
                      type="button"
                      className={`w-full py-2.5 rounded-lg text-xs font-bold transition-all ${
                        isSelected
                          ? 'bg-royal text-white shadow-sm'
                          : 'bg-lightBg hover:bg-slate-100 text-navy'
                      }`}
                    >
                      {isSelected ? 'Selected Package' : `Choose ${pkg.name}`}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="p-6 rounded-2xl bg-white border border-slate-200 flex items-center justify-between">
            <div>
              <h4 className="font-heading font-black text-xl text-navy">{service.name} Standard</h4>
              <p className="text-xs text-slate-500 mt-1">{service.scopePages} &bull; {service.deliveryTime}</p>
            </div>
            <span className="font-heading font-black text-2xl text-navy">${basePackagePrice.toLocaleString()} USD</span>
          </div>
        )}
      </div>

      {/* 2. Optional Add-ons */}
      {service.addOns && service.addOns.length > 0 && (
        <div className="space-y-4">
          <div className="pb-2 border-b border-slate-200">
            <span className="text-xs font-bold uppercase tracking-wider text-royal">
              Step 2
            </span>
            <h3 className="font-heading font-black text-2xl text-navy">
              Optional Add-Ons & Enhancements
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Customize your package with optional add-ons. Price recalculates automatically on the server.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {service.addOns.map((addon) => {
              const isChecked = selectedAddOnIds.includes(addon.id);
              return (
                <div
                  key={addon.id}
                  onClick={() => toggleAddOn(addon.id)}
                  className={`p-4 rounded-xl border cursor-pointer transition-all flex items-start gap-3.5 ${
                    isChecked
                      ? 'border-royal bg-blue-50/50 ring-2 ring-royal/20 shadow-sm'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => {}} // handled by container onClick
                    className="mt-1 rounded text-royal focus:ring-royal w-4 h-4 cursor-pointer"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-navy truncate">{addon.name}</span>
                      <span className="text-xs font-bold text-royal font-mono shrink-0">
                        +${addon.price.toLocaleString()} USD
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                      {addon.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. Project Requirements Form & Live Checkout Summary */}
      <div className="space-y-4">
        <div className="pb-2 border-b border-slate-200">
          <span className="text-xs font-bold uppercase tracking-wider text-royal">
            Step 3
          </span>
          <h3 className="font-heading font-black text-2xl text-navy">
            Project Requirements & Checkout Details
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Submit your project details so our architects can review your brand requirements upon checkout.
          </p>
        </div>

        {orderNotice && (
          <div className="p-6 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 space-y-3 animate-in fade-in duration-200">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-sm text-amber-950">
                  Payment Processing Unavailable — Order Saved
                </h4>
                <p className="text-xs leading-relaxed mt-1 text-amber-900">
                  {orderNotice.error}
                </p>
              </div>
            </div>
            <div className="pt-2 border-t border-amber-200/60 flex items-center justify-between text-xs">
              <span>Order Number: <strong>{orderNotice.orderNumber}</strong></span>
              <Button href={`/orders/${orderNotice.orderId}?token=${orderNotice.orderToken}`} variant="navy" size="sm">
                View Order Tracking Portal
              </Button>
            </div>
          </div>
        )}

        {checkoutError && (
          <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{checkoutError}</span>
          </div>
        )}

        <form onSubmit={handleCheckout} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Client Requirements Inputs */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-5">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Full Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Julian Vance"
                  className="w-full h-10 px-3.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-royal/30 text-navy"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Work Email <span className="text-rose-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. julian@vancestudios.com"
                  className="w-full h-10 px-3.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-royal/30 text-navy"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Company / Studio Name <span className="text-slate-400 font-normal">(Optional)</span>
                </label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="e.g. Vance Architecture Studio"
                  className="w-full h-10 px-3.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-royal/30 text-navy"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Existing Website URL <span className="text-slate-400 font-normal">(Optional)</span>
                </label>
                <input
                  type="url"
                  value={existingUrl}
                  onChange={(e) => setExistingUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full h-10 px-3.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-royal/30 text-navy"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Project Vision & Scope Description <span className="text-rose-500">*</span>
              </label>
              <textarea
                rows={3}
                required
                value={projectDescription}
                onChange={(e) => setProjectDescription(e.target.value)}
                placeholder="Describe your brand, target audience, primary website goals, and key deliverables..."
                className="w-full p-3 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-royal/30 text-navy"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Reference Websites or Aesthetics Admired <span className="text-slate-400 font-normal">(Optional)</span>
              </label>
              <input
                type="text"
                value={referenceWebsites}
                onChange={(e) => setReferenceWebsites(e.target.value)}
                placeholder="URLs of competitor sites or design inspirations..."
                className="w-full h-10 px-3.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-royal/30 text-navy"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Special Requirements or Asset Drive Link <span className="text-slate-400 font-normal">(Optional)</span>
              </label>
              <input
                type="text"
                value={specialRequirements}
                onChange={(e) => setSpecialRequirements(e.target.value)}
                placeholder="Google Drive link to logo/photos, or specific deadline requests..."
                className="w-full h-10 px-3.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-royal/30 text-navy"
              />
            </div>
          </div>

          {/* Real-time Order Summary Card */}
          <div className="lg:col-span-5 bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 shadow-premium space-y-6">
            <h4 className="font-heading font-black text-lg text-navy pb-3 border-b border-slate-100 flex items-center justify-between">
              <span>Order Summary</span>
              <Badge platform={service.platform} size="sm" />
            </h4>

            {/* Line items */}
            <div className="space-y-3 text-xs">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="font-bold text-navy block text-sm">{service.name}</span>
                  <span className="text-slate-500 font-medium">{activePackage?.name || 'Standard'}</span>
                </div>
                <span className="font-bold text-navy font-mono text-sm">
                  ${basePackagePrice.toLocaleString()} USD
                </span>
              </div>

              {selectedAddOnIds.length > 0 && (
                <div className="pt-2 border-t border-slate-100 space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                    Selected Add-ons:
                  </span>
                  {(service.addOns || [])
                    .filter((a) => selectedAddOnIds.includes(a.id))
                    .map((a) => (
                      <div key={a.id} className="flex items-center justify-between text-slate-600">
                        <span className="truncate pr-2">{a.name}</span>
                        <span className="font-mono font-medium shrink-0">+${a.price}</span>
                      </div>
                    ))}
                </div>
              )}

              {/* Coupon Form */}
              <div className="pt-3 border-t border-slate-100 space-y-2">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Promotional Coupon Code:
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                    placeholder="e.g. LAUNCH20"
                    className="flex-1 h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono uppercase text-navy focus:outline-none focus:ring-2 focus:ring-royal/30"
                  />
                  <Button
                    type="button"
                    onClick={handleApplyCoupon}
                    variant="outline"
                    size="sm"
                    isLoading={validatingCoupon}
                  >
                    Apply
                  </Button>
                </div>
                {couponMessage && (
                  <p className="text-xs text-emerald-600 font-semibold">{couponMessage}</p>
                )}
                {couponError && (
                  <p className="text-xs text-rose-600 font-medium">{couponError}</p>
                )}
              </div>

              {/* Pricing breakdown */}
              <div className="pt-3 border-t border-slate-100 space-y-1.5 text-xs">
                <div className="flex justify-between text-slate-500">
                  <span>Subtotal:</span>
                  <span className="font-mono">${subtotal.toLocaleString()} USD</span>
                </div>
                {couponDiscount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-semibold">
                    <span>Discount Applied:</span>
                    <span className="font-mono">-${couponDiscount.toLocaleString()} USD</span>
                  </div>
                )}
                <div className="flex justify-between text-base font-black text-navy pt-2 border-t border-slate-200">
                  <span>Total Due Today:</span>
                  <span className="font-mono">${finalTotal.toLocaleString()} USD</span>
                </div>
              </div>
            </div>

            {/* Checkout Action Button */}
            <div className="pt-2 space-y-3">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                isLoading={submitting}
                className="w-full bg-royal hover:bg-royal-hover text-white shadow-glow-royal font-bold text-sm h-12"
              >
                <Lock className="w-4 h-4 mr-2" />
                <span>Pay & Start Project (${finalTotal.toLocaleString()} USD)</span>
              </Button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Secure 256-Bit SSL Encrypted &bull; 100% Client IP Ownership</span>
              </div>
            </div>

          </div>
        </form>
      </div>

    </div>
  );
};
