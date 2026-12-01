'use client';

import React, { useEffect, useState } from 'react';
import { PricingTier } from '@/lib/types';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { DollarSign, Save, Plus, Trash2, CheckCircle2, Edit } from 'lucide-react';

export default function AdminPricingPage() {
  const [tiers, setTiers] = useState<PricingTier[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingTier, setEditingTier] = useState<PricingTier | null>(null);
  const [saving, setSaving] = useState(false);

  const fetchTiers = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/pricing');
      const data = await res.json();
      if (data.tiers) {
        setTiers(data.tiers);
      }
    } catch (err) {
      console.error('Failed to load pricing:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTiers();
  }, []);

  const handleSaveTier = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTier) return;
    setSaving(true);
    try {
      const res = await fetch('/api/pricing', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingTier),
      });
      if (res.ok) {
        setTiers((prev) =>
          prev.map((t) => (t._id === editingTier._id || t.id === editingTier.id ? editingTier : t))
        );
        setEditingTier(null);
      }
    } catch (err) {
      console.error('Failed to update pricing:', err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading font-black text-2xl sm:text-3xl text-navy">
          Pricing Starting-Point Management
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Update public pricing tiers, included deliverables, and turnaround expectations.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {tiers.map((tier) => (
          <div
            key={tier._id || tier.id || tier.name}
            className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-royal">
                  {tier.platform}
                </span>
                {tier.badge && (
                  <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-medium">
                    {tier.badge}
                  </span>
                )}
              </div>

              <h3 className="font-heading font-black text-xl text-navy mb-1">
                {tier.name}
              </h3>

              <div className="flex items-baseline gap-1 my-3 pb-3 border-b border-slate-100">
                <span className="font-heading font-black text-2xl text-navy">
                  ${tier.startingPrice?.toLocaleString()}
                </span>
                <span className="text-xs text-slate-400">USD</span>
                <span className="text-xs text-slate-400 ml-auto font-mono">
                  {tier.turnaroundTime}
                </span>
              </div>

              <p className="text-xs text-slate-500 mb-4">{tier.description}</p>

              <div className="space-y-2 mb-4">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                  Included Features ({tier.features.length})
                </span>
                <ul className="space-y-1.5 text-xs text-slate-600">
                  {tier.features.slice(0, 4).map((f, i) => (
                    <li key={i} className="flex items-center gap-1.5 truncate">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                  {tier.features.length > 4 && (
                    <li className="text-[11px] text-slate-400 font-medium">
                      + {tier.features.length - 4} more deliverables
                    </li>
                  )}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <Button
                onClick={() => setEditingTier({ ...tier })}
                variant="outline"
                size="sm"
                className="w-full"
              >
                <Edit className="w-3.5 h-3.5 mr-1.5" />
                <span>Edit Pricing Tier</span>
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Edit Tier Modal */}
      {editingTier && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveTier}
            className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl space-y-5"
          >
            <h3 className="font-heading font-black text-xl text-navy pb-3 border-b border-slate-100">
              Edit {editingTier.name}
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Starting Price ($ USD)
                </label>
                <input
                  type="number"
                  value={editingTier.startingPrice}
                  onChange={(e) =>
                    setEditingTier({ ...editingTier, startingPrice: Number(e.target.value) })
                  }
                  className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm text-navy"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Turnaround Time
                </label>
                <input
                  type="text"
                  value={editingTier.turnaroundTime}
                  onChange={(e) =>
                    setEditingTier({ ...editingTier, turnaroundTime: e.target.value })
                  }
                  className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm text-navy"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Description
              </label>
              <textarea
                rows={2}
                value={editingTier.description}
                onChange={(e) =>
                  setEditingTier({ ...editingTier, description: e.target.value })
                }
                className="w-full p-3 rounded-lg border border-slate-200 text-xs text-navy"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Recommended For
              </label>
              <input
                type="text"
                value={editingTier.bestFor}
                onChange={(e) =>
                  setEditingTier({ ...editingTier, bestFor: e.target.value })
                }
                className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs text-navy"
              />
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
              <Button
                type="button"
                variant="outline"
                size="md"
                onClick={() => setEditingTier(null)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="primary"
                size="md"
                isLoading={saving}
              >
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
