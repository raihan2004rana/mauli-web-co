'use client';

import React, { useEffect, useState } from 'react';
import { ServiceItem } from '@/lib/types';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Briefcase, Edit, Save, CheckCircle2 } from 'lucide-react';

export default function AdminServicesPage() {
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingService, setEditingService] = useState<ServiceItem | null>(null);
  const [saving, setSaving] = useState(false);

  const fetchServices = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/services');
      const data = await res.json();
      if (data.services) {
        setServices(data.services);
      }
    } catch (err) {
      console.error('Failed to load services:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingService) return;
    setSaving(true);
    try {
      const res = await fetch('/api/services', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingService),
      });
      if (res.ok) {
        setServices((prev) =>
          prev.map((s) => (s._id === editingService._id || s.id === editingService.id ? editingService : s))
        );
        setEditingService(null);
      }
    } catch (err) {
      console.error('Failed to update service:', err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading font-black text-2xl sm:text-3xl text-navy">
          Agency Services Management
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Manage services specifications, platform tags, and delivery expectations.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map((item) => (
          <div
            key={item._id || item.id || item.title}
            className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-royal uppercase tracking-wider font-mono">
                  {item.platform}
                </span>
                <span className="text-xs font-bold text-navy bg-slate-100 px-2 py-0.5 rounded">
                  {item.startingPrice}
                </span>
              </div>

              <h3 className="font-heading font-black text-xl text-navy">{item.title}</h3>
              <p className="text-xs text-slate-500">{item.description}</p>

              <div className="space-y-1.5 pt-2">
                {item.features.map((f, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-slate-700">
                    <CheckCircle2 className="w-3.5 h-3.5 text-royal shrink-0" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100">
              <Button
                onClick={() => setEditingService({ ...item })}
                variant="outline"
                size="sm"
                className="w-full"
              >
                <Edit className="w-3.5 h-3.5 mr-1.5" />
                <span>Edit Service</span>
              </Button>
            </div>
          </div>
        ))}
      </div>

      {editingService && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleSave}
            className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl space-y-4"
          >
            <h3 className="font-heading font-black text-xl text-navy pb-3 border-b border-slate-100">
              Edit Service: {editingService.title}
            </h3>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Title
              </label>
              <input
                type="text"
                value={editingService.title}
                onChange={(e) => setEditingService({ ...editingService, title: e.target.value })}
                className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm text-navy"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Tagline
              </label>
              <input
                type="text"
                value={editingService.tagline}
                onChange={(e) => setEditingService({ ...editingService, tagline: e.target.value })}
                className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm text-navy"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Description
              </label>
              <textarea
                rows={3}
                value={editingService.description}
                onChange={(e) => setEditingService({ ...editingService, description: e.target.value })}
                className="w-full p-3 rounded-lg border border-slate-200 text-xs text-navy"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Starting Price
                </label>
                <input
                  type="text"
                  value={editingService.startingPrice}
                  onChange={(e) => setEditingService({ ...editingService, startingPrice: e.target.value })}
                  className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs text-navy"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Delivery Time
                </label>
                <input
                  type="text"
                  value={editingService.deliveryTime}
                  onChange={(e) => setEditingService({ ...editingService, deliveryTime: e.target.value })}
                  className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs text-navy"
                />
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
              <Button type="button" variant="outline" size="md" onClick={() => setEditingService(null)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="md" isLoading={saving}>
                <Save className="w-4 h-4 mr-1.5" />
                <span>Save Changes</span>
              </Button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
