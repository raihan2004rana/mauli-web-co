'use client';

import React, { useEffect, useState } from 'react';
import { Testimonial, PlatformType } from '@/lib/types';
import { Button } from '@/components/ui/Button';
import {
  MessageSquareQuote,
  Plus,
  Trash2,
  CheckCircle2,
  Eye,
  EyeOff,
  Save,
  X,
  Star,
} from 'lucide-react';

export default function AdminTestimonialsPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Testimonial | null>(null);

  const [clientName, setClientName] = useState('');
  const [clientRole, setClientRole] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [platformUsed, setPlatformUsed] = useState<PlatformType>('Custom');
  const [quote, setQuote] = useState('');
  const [verified, setVerified] = useState(true);
  const [isPublished, setIsPublished] = useState(true);
  const [displayOrder, setDisplayOrder] = useState(1);
  const [saving, setSaving] = useState(false);

  const loadTestimonials = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/testimonials?admin=true');
      const data = await res.json();
      if (data.testimonials) {
        setTestimonials(data.testimonials);
      }
    } catch (err) {
      console.error('Failed to load testimonials:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTestimonials();
  }, []);

  const openNew = () => {
    setEditing(null);
    setClientName('');
    setClientRole('');
    setCompanyName('');
    setPlatformUsed('Custom');
    setQuote('');
    setVerified(true);
    setIsPublished(true);
    setDisplayOrder(testimonials.length + 1);
    setModalOpen(true);
  };

  const openEdit = (item: Testimonial) => {
    setEditing(item);
    setClientName(item.clientName);
    setClientRole(item.clientRole);
    setCompanyName(item.companyName);
    setPlatformUsed(item.platformUsed);
    setQuote(item.quote);
    setVerified(item.verified);
    setIsPublished(item.isPublished);
    setDisplayOrder(item.displayOrder);
    setModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const payload = {
      clientName,
      clientRole,
      companyName,
      platformUsed,
      quote,
      verified,
      isPublished,
      displayOrder,
    };

    try {
      if (editing) {
        const id = (editing._id || editing.id)!;
        const res = await fetch(`/api/testimonials/${id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (res.ok) {
          await loadTestimonials();
          setModalOpen(false);
        }
      } else {
        const res = await fetch('/api/testimonials', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (res.ok) {
          await loadTestimonials();
          setModalOpen(false);
        }
      }
    } catch (err) {
      console.error('Error saving testimonial:', err);
    } finally {
      setSaving(false);
    }
  };

  const togglePublish = async (item: Testimonial) => {
    const id = (item._id || item.id)!;
    const res = await fetch(`/api/testimonials/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isPublished: !item.isPublished }),
    });
    if (res.ok) {
      setTestimonials((prev) =>
        prev.map((t) => ((t._id || t.id) === id ? { ...t, isPublished: !item.isPublished } : t))
      );
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this testimonial permanently?')) return;
    const res = await fetch(`/api/testimonials/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setTestimonials((prev) => prev.filter((t) => (t._id || t.id) !== id));
    }
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-black text-2xl sm:text-3xl text-navy flex items-center gap-2.5">
            <MessageSquareQuote className="w-7 h-7 text-[#0000FF]" />
            <span>Client Testimonials CMS</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Manage verified client reviews shown on the Homepage Bento Grid &amp; Testimonials sections.
          </p>
        </div>

        <Button onClick={openNew} variant="primary" size="md">
          <Plus className="w-4 h-4 mr-1.5" />
          <span>Add Testimonial</span>
        </Button>
      </div>

      {loading ? (
        <div className="p-12 text-center text-xs font-mono text-slate-400">
          Loading client testimonials...
        </div>
      ) : testimonials.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 space-y-3">
          <MessageSquareQuote className="w-10 h-10 text-slate-300 mx-auto" />
          <p className="text-sm font-bold text-navy">No testimonials yet</p>
          <Button onClick={openNew} variant="primary" size="sm">
            Create First Testimonial
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {testimonials.map((t) => {
            const id = (t._id || t.id)!;
            return (
              <div
                key={id}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-[#0000FF] text-[10px] font-mono font-bold">
                        {t.platformUsed}
                      </span>
                      {t.verified && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                          <CheckCircle2 className="w-3 h-3" />
                          Verified
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => togglePublish(t)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold ${
                        t.isPublished
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      {t.isPublished ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                      <span>{t.isPublished ? 'Published' : 'Draft'}</span>
                    </button>
                  </div>

                  <div className="flex text-amber-400 gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>

                  <p className="text-xs sm:text-sm text-slate-700 italic leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <strong className="text-sm text-navy block">{t.clientName}</strong>
                    <span className="text-xs text-slate-500">
                      {t.clientRole}
                      {t.companyName ? `, ${t.companyName}` : ''}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openEdit(t)}
                      className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-navy"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(id)}
                      className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-heading font-black text-lg text-navy">
                {editing ? 'Edit Client Testimonial' : 'Add Client Testimonial'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Client Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="Julian Vance"
                    className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs text-navy"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Role / Title
                  </label>
                  <input
                    type="text"
                    value={clientRole}
                    onChange={(e) => setClientRole(e.target.value)}
                    placeholder="Principal"
                    className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs text-navy"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Company Name
                  </label>
                  <input
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Vance Studio"
                    className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs text-navy"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Platform
                  </label>
                  <select
                    value={platformUsed}
                    onChange={(e) => setPlatformUsed(e.target.value as PlatformType)}
                    className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs bg-white text-navy"
                  >
                    <option value="Custom">Custom</option>
                    <option value="Wix">Wix</option>
                    <option value="Squarespace">Squarespace</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                  Client Quote *
                </label>
                <textarea
                  rows={3}
                  required
                  value={quote}
                  onChange={(e) => setQuote(e.target.value)}
                  className="w-full p-3 rounded-lg border border-slate-200 text-xs text-navy"
                />
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-1">
                <label className="flex items-center gap-2 text-xs font-semibold text-navy cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isPublished}
                    onChange={(e) => setIsPublished(e.target.checked)}
                  />
                  <span>Publish Immediately</span>
                </label>
                <label className="flex items-center gap-2 text-xs font-semibold text-navy cursor-pointer">
                  <input
                    type="checkbox"
                    checked={verified}
                    onChange={(e) => setVerified(e.target.checked)}
                  />
                  <span>Verified Client Badge</span>
                </label>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <Button type="button" variant="outline" size="sm" onClick={() => setModalOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary" size="sm" isLoading={saving}>
                  <Save className="w-3.5 h-3.5 mr-1.5" />
                  <span>{editing ? 'Update Testimonial' : 'Save Testimonial'}</span>
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
