'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { ProductizedService, ServicePackage, ServiceAddOn, PlatformType, ServiceMarketplaceCategory } from '@/lib/types';
import { Button } from '@/components/ui/Button';
import { slugify } from '@/lib/utils';
import {
  Upload,
  Plus,
  X,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  Save,
  Layers,
  Clock,
  DollarSign,
} from 'lucide-react';

interface ProductizedServiceFormProps {
  initialData?: ProductizedService;
  isEditing?: boolean;
}

export const ProductizedServiceForm: React.FC<ProductizedServiceFormProps> = ({
  initialData,
  isEditing = false,
}) => {
  const router = useRouter();

  const [name, setName] = useState(initialData?.name || '');
  const [slug, setSlug] = useState(initialData?.slug || '');
  const [thumbnail, setThumbnail] = useState(
    initialData?.thumbnail ||
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80'
  );
  const [shortDescription, setShortDescription] = useState(initialData?.shortDescription || '');
  const [detailedDescription, setDetailedDescription] = useState(initialData?.detailedDescription || '');
  const [platform, setPlatform] = useState<PlatformType>(initialData?.platform || 'Custom');
  const [category, setCategory] = useState<ServiceMarketplaceCategory>(
    initialData?.category || 'Business Websites'
  );
  const [regularPrice, setRegularPrice] = useState<number>(initialData?.regularPrice || 2400);
  const [salePrice, setSalePrice] = useState<number | undefined>(initialData?.salePrice);
  const [discountPercentage, setDiscountPercentage] = useState<number | undefined>(
    initialData?.discountPercentage || 15
  );
  const [isDiscountActive, setIsDiscountActive] = useState<boolean>(initialData?.isDiscountActive ?? false);
  const [scopePages, setScopePages] = useState(initialData?.scopePages || 'Up to 8 Custom Pages');
  const [revisions, setRevisions] = useState(initialData?.revisions || '3 Rounds of Revisions');
  const [deliveryTime, setDeliveryTime] = useState(initialData?.deliveryTime || '14 Business Days');
  const [isDirectPurchaseEnabled, setIsDirectPurchaseEnabled] = useState<boolean>(
    initialData?.isDirectPurchaseEnabled ?? true
  );
  const [isFeatured, setIsFeatured] = useState<boolean>(initialData?.isFeatured || false);
  const [status, setStatus] = useState<'published' | 'draft' | 'archived'>(
    initialData?.status || 'published'
  );
  const [displayOrder, setDisplayOrder] = useState<number>(initialData?.displayOrder || 1);

  // Dynamic Features
  const [features, setFeatures] = useState<string[]>(
    initialData?.features || [
      'Bespoke visual responsive design',
      'Dynamic CMS collections setup',
      'Contact and booking lead forms',
      'Core SEO and Open Graph calibration',
    ]
  );
  const [newFeature, setNewFeature] = useState('');

  // Packages
  const defaultStarterPkg: ServicePackage = {
    tier: 'Starter',
    name: 'Starter Package',
    price: 1800,
    features: ['5 Pages', '2 Revisions', 'Core SEO'],
    deliveryTime: '10 Days',
    revisions: '2 Rounds',
    scopePages: '5 Pages',
    isVisible: true,
    displayOrder: 1,
  };

  const defaultProPkg: ServicePackage = {
    tier: 'Professional',
    name: 'Professional Flagship',
    price: 2400,
    salePrice: 1950,
    features: ['8 Pages', '4 Revisions', 'CMS Collections', 'Consultation Booking'],
    deliveryTime: '14 Days',
    revisions: '4 Rounds',
    scopePages: '8 Pages',
    isVisible: true,
    displayOrder: 2,
  };

  const defaultPremiumPkg: ServicePackage = {
    tier: 'Premium',
    name: 'Enterprise Scale',
    price: 3600,
    features: ['15 Pages', 'Unlimited Revisions during build', 'Multi-lingual', '60 Days Support'],
    deliveryTime: '21 Days',
    revisions: 'Unlimited',
    scopePages: '15 Pages',
    isVisible: true,
    displayOrder: 3,
  };

  const [packages, setPackages] = useState<ServicePackage[]>(
    initialData?.packages && initialData.packages.length > 0
      ? initialData.packages
      : [defaultStarterPkg, defaultProPkg, defaultPremiumPkg]
  );

  // Add-ons
  const [addOns, setAddOns] = useState<ServiceAddOn[]>(
    initialData?.addOns || [
      {
        id: 'addon_' + Date.now(),
        name: 'Priority Rush Delivery (-5 Days)',
        price: 450,
        description: 'Accelerated production delivery',
      },
    ]
  );
  const [newAddOnName, setNewAddOnName] = useState('');
  const [newAddOnPrice, setNewAddOnPrice] = useState<number>(350);
  const [newAddOnDesc, setNewAddOnDesc] = useState('');

  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAutoSlug = () => {
    if (name) setSlug(slugify(name));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch('/api/upload', { method: 'POST', body: formData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setThumbnail(data.url);
    } catch (err: any) {
      setError(err.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleAddFeature = () => {
    if (newFeature.trim()) {
      setFeatures([...features, newFeature.trim()]);
      setNewFeature('');
    }
  };

  const handleAddAddOn = () => {
    if (newAddOnName.trim()) {
      setAddOns([
        ...addOns,
        {
          id: 'addon_' + Date.now(),
          name: newAddOnName.trim(),
          price: Number(newAddOnPrice),
          description: newAddOnDesc.trim(),
        },
      ]);
      setNewAddOnName('');
      setNewAddOnPrice(300);
      setNewAddOnDesc('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const payload = {
      name,
      slug: slug || slugify(name),
      thumbnail,
      shortDescription,
      detailedDescription,
      platform,
      category,
      regularPrice: Number(regularPrice),
      salePrice: isDiscountActive && salePrice ? Number(salePrice) : undefined,
      discountPercentage: isDiscountActive ? Number(discountPercentage) : undefined,
      isDiscountActive,
      scopePages,
      revisions,
      deliveryTime,
      features,
      packages,
      addOns,
      isDirectPurchaseEnabled,
      isFeatured,
      status,
      displayOrder: Number(displayOrder),
    };

    try {
      const url = isEditing
        ? `/api/services/${initialData?._id || initialData?.id}`
        : '/api/services';
      const method = isEditing ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save service');

      router.push('/admin/services');
      router.refresh();
    } catch (err: any) {
      setError(err.message || 'Error saving service');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-5xl mx-auto pb-12">
      {/* Action Header */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => router.push('/admin/services')}
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-navy transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Services Catalog</span>
        </button>

        <div className="flex items-center gap-3">
          <Button
            type="button"
            variant="outline"
            size="md"
            onClick={() => router.push('/admin/services')}
          >
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="md" isLoading={saving}>
            <Save className="w-4 h-4 mr-2" />
            <span>{isEditing ? 'Save Changes' : 'Publish Service'}</span>
          </Button>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Core Fields */}
        <div className="lg:col-span-8 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <h3 className="font-heading font-black text-xl text-navy pb-3 border-b border-slate-100">
            Service Specifications
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Service Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Wix Studio Business Flagship"
                className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm text-navy"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                  Slug <span className="text-rose-500">*</span>
                </label>
                <button
                  type="button"
                  onClick={handleAutoSlug}
                  className="text-[11px] font-bold text-royal hover:underline"
                >
                  Auto Generate
                </button>
              </div>
              <input
                type="text"
                required
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="e.g. wix-business-website"
                className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm font-mono text-navy"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Platform <span className="text-rose-500">*</span>
              </label>
              <select
                value={platform}
                onChange={(e) => setPlatform(e.target.value as PlatformType)}
                className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs font-bold text-navy bg-white"
              >
                <option value="Custom">Custom Next.js Development</option>
                <option value="Wix">Wix Studio</option>
                <option value="Squarespace">Squarespace</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Service Category <span className="text-rose-500">*</span>
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ServiceMarketplaceCategory)}
                className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs font-bold text-navy bg-white"
              >
                <option value="Business Websites">Business Websites</option>
                <option value="E-commerce">E-commerce</option>
                <option value="Portfolio">Portfolio</option>
                <option value="Web Applications">Web Applications</option>
                <option value="Landing Pages">Landing Pages</option>
                <option value="Website Redesign">Website Redesign</option>
                <option value="Maintenance">Maintenance</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Short Summary Description <span className="text-rose-500">*</span>
            </label>
            <textarea
              rows={2}
              required
              value={shortDescription}
              onChange={(e) => setShortDescription(e.target.value)}
              placeholder="Concise overview shown in marketplace cards..."
              className="w-full p-3 rounded-lg border border-slate-200 text-xs text-navy"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Complete Detailed Description <span className="text-rose-500">*</span>
            </label>
            <textarea
              rows={5}
              required
              value={detailedDescription}
              onChange={(e) => setDetailedDescription(e.target.value)}
              placeholder="In-depth explanation of deliverables, process, and technical benefits..."
              className="w-full p-3 rounded-lg border border-slate-200 text-xs text-navy"
            />
          </div>

          {/* Pricing Config */}
          <div className="pt-2 border-t border-slate-100 space-y-4">
            <h4 className="font-heading font-black text-base text-navy">
              Base Service Pricing
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Regular Price ($ USD)
                </label>
                <input
                  type="number"
                  required
                  value={regularPrice}
                  onChange={(e) => setRegularPrice(Number(e.target.value))}
                  className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm font-mono text-navy"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Sale Price ($ USD)
                </label>
                <input
                  type="number"
                  value={salePrice || ''}
                  onChange={(e) => setSalePrice(e.target.value ? Number(e.target.value) : undefined)}
                  placeholder="Optional discounted price"
                  className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm font-mono text-navy"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Discount (%)
                </label>
                <input
                  type="number"
                  value={discountPercentage || ''}
                  onChange={(e) =>
                    setDiscountPercentage(e.target.value ? Number(e.target.value) : undefined)
                  }
                  className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm font-mono text-navy"
                />
              </div>
            </div>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isDiscountActive}
                onChange={(e) => setIsDiscountActive(e.target.checked)}
                className="rounded text-royal focus:ring-royal w-4 h-4"
              />
              <span className="text-xs font-bold text-slate-700">
                Activate Promotional Sale Discount Badge on Marketplace
              </span>
            </label>
          </div>

          {/* Features Builder */}
          <div className="pt-2 border-t border-slate-100 space-y-3">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
              Deliverables & Included Features
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={newFeature}
                onChange={(e) => setNewFeature(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddFeature())}
                placeholder="e.g. Appointment booking and calendar sync"
                className="flex-1 h-9 px-3 rounded-lg border border-slate-200 text-xs text-navy"
              />
              <Button type="button" onClick={handleAddFeature} variant="outline" size="sm">
                Add
              </Button>
            </div>
            <div className="space-y-1.5">
              {features.map((f, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-2 rounded-lg bg-lightBg border border-slate-200 text-xs text-navy"
                >
                  <span className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{f}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setFeatures(features.filter((_, idx) => idx !== i))}
                    className="text-slate-400 hover:text-rose-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Optional Add-Ons Manager */}
          <div className="pt-2 border-t border-slate-100 space-y-4">
            <h4 className="font-heading font-black text-base text-navy">
              Configurable Optional Add-Ons
            </h4>
            <div className="p-4 rounded-xl bg-lightBg border border-slate-200 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Add-on title (e.g. Extra 5 Pages)"
                  value={newAddOnName}
                  onChange={(e) => setNewAddOnName(e.target.value)}
                  className="h-9 px-3 rounded-lg border border-slate-200 text-xs text-navy"
                />
                <input
                  type="number"
                  placeholder="Price ($ USD)"
                  value={newAddOnPrice}
                  onChange={(e) => setNewAddOnPrice(Number(e.target.value))}
                  className="h-9 px-3 rounded-lg border border-slate-200 text-xs text-navy"
                />
              </div>
              <input
                type="text"
                placeholder="Brief description of add-on"
                value={newAddOnDesc}
                onChange={(e) => setNewAddOnDesc(e.target.value)}
                className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs text-navy"
              />
              <div className="flex justify-end">
                <Button type="button" onClick={handleAddAddOn} variant="outline" size="sm">
                  <Plus className="w-3.5 h-3.5 mr-1" />
                  <span>Add Optional Add-on</span>
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              {addOns.map((addon) => (
                <div
                  key={addon.id}
                  className="p-3 rounded-lg bg-white border border-slate-200 flex items-center justify-between text-xs"
                >
                  <div>
                    <span className="font-bold text-navy">{addon.name}</span>
                    <span className="text-slate-500 block">{addon.description}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-bold font-mono text-royal">+${addon.price}</span>
                    <button
                      type="button"
                      onClick={() => setAddOns(addOns.filter((a) => a.id !== addon.id))}
                      className="text-slate-400 hover:text-rose-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Publishing & Media */}
        <div className="lg:col-span-4 space-y-6">
          
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
            <h4 className="font-heading font-black text-base text-navy pb-2 border-b border-slate-100">
              Publishing & Access
            </h4>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Publication Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as any)}
                className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs font-bold text-navy bg-white"
              >
                <option value="published">Published (Live in Marketplace)</option>
                <option value="draft">Draft (Hidden)</option>
                <option value="archived">Archived</option>
              </select>
            </div>

            <label className="flex items-center gap-2 cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={isDirectPurchaseEnabled}
                onChange={(e) => setIsDirectPurchaseEnabled(e.target.checked)}
                className="rounded text-royal focus:ring-royal w-4 h-4"
              />
              <span className="text-xs font-bold text-slate-700">
                Enable Direct Online Purchasing
              </span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isFeatured}
                onChange={(e) => setIsFeatured(e.target.checked)}
                className="rounded text-royal focus:ring-royal w-4 h-4"
              />
              <span className="text-xs font-bold text-slate-700">
                Mark as Featured Flagship Service
              </span>
            </label>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Delivery Time
                </label>
                <input
                  type="text"
                  value={deliveryTime}
                  onChange={(e) => setDeliveryTime(e.target.value)}
                  className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs text-navy"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Display Order
                </label>
                <input
                  type="number"
                  value={displayOrder}
                  onChange={(e) => setDisplayOrder(Number(e.target.value))}
                  className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs text-navy"
                />
              </div>
            </div>
          </div>

          {/* Media Card */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
            <h4 className="font-heading font-black text-base text-navy pb-2 border-b border-slate-100">
              Service Thumbnail
            </h4>

            {thumbnail && (
              <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                <Image src={thumbnail} alt="Thumbnail Preview" fill className="object-cover" />
              </div>
            )}

            <input
              type="text"
              value={thumbnail}
              onChange={(e) => setThumbnail(e.target.value)}
              className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-mono text-navy"
            />

            <label className="inline-flex items-center justify-center w-full h-10 px-4 rounded-lg bg-lightBg border border-slate-200 hover:bg-slate-100 text-xs font-bold text-navy cursor-pointer transition-colors">
              <Upload className="w-4 h-4 mr-2 text-royal" />
              <span>{uploading ? 'Uploading...' : 'Upload Image'}</span>
              <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            </label>
          </div>

        </div>

      </div>
    </form>
  );
};
