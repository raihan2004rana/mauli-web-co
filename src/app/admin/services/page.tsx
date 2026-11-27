'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ProductizedService } from '@/lib/types';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import {
  Briefcase,
  PlusCircle,
  Search,
  Edit,
  Trash2,
  ExternalLink,
  ShoppingBag,
  CheckCircle2,
  Tag,
} from 'lucide-react';

export default function AdminServicesManagementPage() {
  const [services, setServices] = useState<ProductizedService[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [platformFilter, setPlatformFilter] = useState('All');

  const fetchServices = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/services?status=All');
      const data = await res.json();
      if (data.services) {
        setServices(data.services);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to permanently delete this productized service?')) return;
    try {
      const res = await fetch(`/api/services/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setServices((prev) => prev.filter((s) => s._id !== id && s.id !== id));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleDirectPurchase = async (service: ProductizedService) => {
    const newVal = !service.isDirectPurchaseEnabled;
    try {
      const res = await fetch(`/api/services/${service._id || service.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isDirectPurchaseEnabled: newVal }),
      });
      if (res.ok) {
        setServices((prev) =>
          prev.map((s) =>
            s._id === service._id || s.id === service.id
              ? { ...s, isDirectPurchaseEnabled: newVal }
              : s
          )
        );
      }
    } catch (err) {
      console.error(err);
    }
  };

  const filtered = services.filter((s) => {
    if (platformFilter !== 'All' && s.platform !== platformFilter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        s.name.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.shortDescription.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-black text-2xl sm:text-3xl text-navy">
            Services Marketplace Catalog
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Manage productized website packages, pricing tiers, promotional discounts, and direct purchasing controls.
          </p>
        </div>

        <Button href="/admin/services/new" variant="primary" size="md">
          <PlusCircle className="w-4 h-4 mr-2" />
          <span>Add New Service</span>
        </Button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search services..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-10 pl-9 pr-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-royal/30 text-navy"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          {['All', 'Custom', 'Wix', 'Squarespace'].map((p) => (
            <button
              key={p}
              onClick={() => setPlatformFilter(p)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                platformFilter === p
                  ? 'bg-navy text-white shadow-sm'
                  : 'bg-lightBg text-slate-600 hover:bg-slate-100 hover:text-navy'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Services Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase tracking-wider font-bold">
                <th className="py-3.5 px-4">Service</th>
                <th className="py-3.5 px-4">Platform</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Base Pricing</th>
                <th className="py-3.5 px-4">Direct Purchasing</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400">
                    Loading services catalog...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400">
                    No services found. Click &ldquo;Add New Service&rdquo; to create one.
                  </td>
                </tr>
              ) : (
                filtered.map((service) => (
                  <tr key={service._id || service.id} className="hover:bg-slate-50/70 transition-colors">
                    
                    {/* Thumbnail & Title */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-9 rounded-lg overflow-hidden relative bg-slate-100 shrink-0 border border-slate-200">
                          <Image src={service.thumbnail} alt={service.name} fill className="object-cover" />
                        </div>
                        <div>
                          <span className="font-bold text-sm text-navy block">{service.name}</span>
                          <span className="text-[10px] text-slate-400 font-mono">/{service.slug}</span>
                        </div>
                      </div>
                    </td>

                    {/* Platform */}
                    <td className="py-3.5 px-4">
                      <Badge platform={service.platform} size="sm" />
                    </td>

                    {/* Category */}
                    <td className="py-3.5 px-4 font-medium text-slate-700">
                      {service.category}
                    </td>

                    {/* Pricing */}
                    <td className="py-3.5 px-4">
                      <div className="font-mono">
                        <span className="font-bold text-navy text-sm block">
                          ${(service.salePrice || service.regularPrice)?.toLocaleString()} USD
                        </span>
                        {service.salePrice && (
                          <span className="text-[10px] text-slate-400 line-through block">
                            ${service.regularPrice?.toLocaleString()} USD
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Direct Purchasing Toggle */}
                    <td className="py-3.5 px-4">
                      <button
                        onClick={() => handleToggleDirectPurchase(service)}
                        className={`px-2.5 py-1 rounded-full font-bold text-[11px] transition-colors ${
                          service.isDirectPurchaseEnabled
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {service.isDirectPurchaseEnabled ? 'Enabled' : 'Disabled'}
                      </button>
                    </td>

                    {/* Status */}
                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${
                          service.status === 'published'
                            ? 'bg-blue-50 text-royal border border-blue-200'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {service.status}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/services/${service.slug}`}
                          target="_blank"
                          className="p-1 rounded text-slate-400 hover:text-navy"
                          title="View Live in Marketplace"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </Link>
                        <Link
                          href={`/admin/services/${service._id || service.id}/edit`}
                          className="p-1 rounded text-royal hover:bg-blue-50"
                          title="Edit Service"
                        >
                          <Edit className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => handleDelete(service._id || service.id || '')}
                          className="p-1 rounded text-slate-400 hover:text-rose-600"
                          title="Delete Service"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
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
