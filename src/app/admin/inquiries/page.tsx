'use client';

import React, { useEffect, useState } from 'react';
import { Inquiry, InquiryStatus } from '@/lib/types';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { formatDate } from '@/lib/utils';
import {
  Inbox,
  Search,
  Filter,
  CheckCircle2,
  Trash2,
  ExternalLink,
  MessageSquare,
  Clock,
  DollarSign,
  User,
  Building,
  Mail,
  Calendar,
  Save,
  X,
} from 'lucide-react';

const ALL_STATUSES: InquiryStatus[] = ['New', 'Contacted', 'Qualified', 'Proposal Sent', 'Won', 'Lost'];

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<string>('All');
  const [search, setSearch] = useState('');
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
  const [adminNotes, setAdminNotes] = useState('');
  const [updatingNotes, setUpdatingNotes] = useState(false);

  const fetchInquiries = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/inquiries');
      const data = await res.json();
      if (data.inquiries) {
        setInquiries(data.inquiries);
      }
    } catch (err) {
      console.error('Failed to load inquiries:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, []);

  const handleStatusChange = async (id: string, newStatus: InquiryStatus) => {
    try {
      const res = await fetch(`/api/inquiries/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        setInquiries((prev) =>
          prev.map((inq) => ((inq._id === id || inq.id === id) ? { ...inq, status: newStatus } : inq))
        );
        if (selectedInquiry && (selectedInquiry._id === id || selectedInquiry.id === id)) {
          setSelectedInquiry({ ...selectedInquiry, status: newStatus });
        }
      }
    } catch (err) {
      console.error('Failed to update status:', err);
    }
  };

  const handleSaveNotes = async () => {
    if (!selectedInquiry) return;
    const id = selectedInquiry._id || selectedInquiry.id;
    setUpdatingNotes(true);
    try {
      const res = await fetch(`/api/inquiries/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: selectedInquiry.status, adminNotes }),
      });
      if (res.ok) {
        setInquiries((prev) =>
          prev.map((inq) => ((inq._id === id || inq.id === id) ? { ...inq, adminNotes } : inq))
        );
        setSelectedInquiry({ ...selectedInquiry, adminNotes });
      }
    } catch (err) {
      console.error('Error saving notes:', err);
    } finally {
      setUpdatingNotes(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this lead record?')) return;
    try {
      const res = await fetch(`/api/inquiries/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setInquiries((prev) => prev.filter((inq) => inq._id !== id && inq.id !== id));
        if (selectedInquiry && (selectedInquiry._id === id || selectedInquiry.id === id)) {
          setSelectedInquiry(null);
        }
      }
    } catch (err) {
      console.error('Failed to delete inquiry:', err);
    }
  };

  const openDetails = (inq: Inquiry) => {
    setSelectedInquiry(inq);
    setAdminNotes(inq.adminNotes || '');
  };

  const filtered = inquiries.filter((inq) => {
    if (activeTab !== 'All' && inq.status !== activeTab) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        inq.name.toLowerCase().includes(q) ||
        inq.email.toLowerCase().includes(q) ||
        (inq.company && inq.company.toLowerCase().includes(q)) ||
        inq.websiteType.toLowerCase().includes(q)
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
            Client Acquisition CRM & Leads
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Track inquiries, update sales pipeline stages, and document client communication notes.
          </p>
        </div>
      </div>

      {/* Filter Tabs & Search */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
          {['All', ...ALL_STATUSES].map((status) => {
            const count = status === 'All' ? inquiries.length : inquiries.filter((i) => i.status === status).length;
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
            placeholder="Search leads..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-9 pl-9 pr-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-royal/30 text-navy"
          />
        </div>
      </div>

      {/* Leads Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase tracking-wider font-bold">
                <th className="py-3.5 px-4">Contact & Company</th>
                <th className="py-3.5 px-4">Website Scope</th>
                <th className="py-3.5 px-4">Platform Preference</th>
                <th className="py-3.5 px-4">Budget</th>
                <th className="py-3.5 px-4">Pipeline Stage</th>
                <th className="py-3.5 px-4">Received</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400">
                    Loading inquiries...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400">
                    No inquiries found in this pipeline view.
                  </td>
                </tr>
              ) : (
                filtered.map((inq) => (
                  <tr key={inq._id || inq.id} className="hover:bg-slate-50/70 transition-colors">
                    
                    {/* Name & Email */}
                    <td className="py-3.5 px-4">
                      <div>
                        <span className="font-bold text-sm text-navy block">{inq.name}</span>
                        <a href={`mailto:${inq.email}`} className="text-[11px] text-royal hover:underline block">
                          {inq.email}
                        </a>
                        {inq.company && (
                          <span className="text-[10px] text-slate-400 block font-medium mt-0.5">
                            {inq.company}
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Scope */}
                    <td className="py-3.5 px-4 font-medium text-slate-700 max-w-xs">
                      <span className="truncate block" title={inq.websiteType}>
                        {inq.websiteType}
                      </span>
                    </td>

                    {/* Platform */}
                    <td className="py-3.5 px-4">
                      <span className="inline-flex items-center px-2 py-0.5 rounded font-mono text-[11px] bg-slate-100 text-slate-700 border border-slate-200 font-medium">
                        {inq.preferredPlatform}
                      </span>
                    </td>

                    {/* Budget */}
                    <td className="py-3.5 px-4 font-mono font-semibold text-navy">
                      {inq.budgetRange}
                    </td>

                    {/* Status Dropdown */}
                    <td className="py-3.5 px-4">
                      <select
                        value={inq.status}
                        onChange={(e) => handleStatusChange(inq._id || inq.id || '', e.target.value as InquiryStatus)}
                        className={`h-8 px-2 rounded-lg font-bold text-xs border cursor-pointer focus:outline-none ${
                          inq.status === 'New'
                            ? 'bg-blue-50 text-blue-800 border-blue-200'
                            : inq.status === 'Won'
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                            : inq.status === 'Proposal Sent'
                            ? 'bg-purple-50 text-purple-800 border-purple-200'
                            : inq.status === 'Lost'
                            ? 'bg-rose-50 text-rose-800 border-rose-200'
                            : 'bg-slate-100 text-slate-800 border-slate-200'
                        }`}
                      >
                        {ALL_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>

                    {/* Date */}
                    <td className="py-3.5 px-4 text-slate-400 whitespace-nowrap">
                      {formatDate(inq.createdAt)}
                    </td>

                    {/* Actions */}
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => openDetails(inq)}
                          className="px-2.5 py-1 rounded bg-lightBg hover:bg-slate-200 text-navy font-bold text-xs transition-colors"
                        >
                          View Details
                        </button>
                        <button
                          onClick={() => handleDelete(inq._id || inq.id || '')}
                          className="p-1 rounded text-slate-400 hover:text-rose-600"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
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

      {/* Details Modal Drawer */}
      {selectedInquiry && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-slate-100 space-y-6">
            
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-royal">
                  Lead Details & CRM
                </span>
                <h3 className="font-heading font-black text-2xl text-navy">
                  {selectedInquiry.name}
                </h3>
              </div>
              <button
                onClick={() => setSelectedInquiry(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-navy hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Info Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
              <div className="p-3 rounded-lg bg-lightBg border border-slate-100">
                <span className="text-slate-400 block mb-0.5">Email</span>
                <a href={`mailto:${selectedInquiry.email}`} className="font-bold text-royal hover:underline break-all">
                  {selectedInquiry.email}
                </a>
              </div>

              <div className="p-3 rounded-lg bg-lightBg border border-slate-100">
                <span className="text-slate-400 block mb-0.5">Company</span>
                <span className="font-bold text-navy">{selectedInquiry.company || 'Not provided'}</span>
              </div>

              <div className="p-3 rounded-lg bg-lightBg border border-slate-100">
                <span className="text-slate-400 block mb-0.5">Budget</span>
                <span className="font-bold font-mono text-navy">{selectedInquiry.budgetRange}</span>
              </div>

              <div className="p-3 rounded-lg bg-lightBg border border-slate-100">
                <span className="text-slate-400 block mb-0.5">Preferred Platform</span>
                <span className="font-bold text-navy">{selectedInquiry.preferredPlatform}</span>
              </div>

              <div className="p-3 rounded-lg bg-lightBg border border-slate-100">
                <span className="text-slate-400 block mb-0.5">Website Type</span>
                <span className="font-bold text-navy">{selectedInquiry.websiteType}</span>
              </div>

              <div className="p-3 rounded-lg bg-lightBg border border-slate-100">
                <span className="text-slate-400 block mb-0.5">Target Launch</span>
                <span className="font-bold text-navy">{selectedInquiry.deadline || 'Flexible'}</span>
              </div>
            </div>

            {selectedInquiry.referenceUrl && (
              <div className="p-3 rounded-lg bg-lightBg border border-slate-100 text-xs">
                <span className="text-slate-400 block mb-0.5">Reference or Existing Site URL:</span>
                <a
                  href={selectedInquiry.referenceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-royal hover:underline inline-flex items-center gap-1"
                >
                  <span>{selectedInquiry.referenceUrl}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}

            {/* Description */}
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-1.5">
                Client Project Vision & Requirements:
              </span>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700 whitespace-pre-wrap leading-relaxed font-sans">
                {selectedInquiry.description}
              </div>
            </div>

            {/* Internal Admin Notes */}
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                Internal Agency Notes & Communication Log
              </label>
              <textarea
                rows={3}
                value={adminNotes}
                onChange={(e) => setAdminNotes(e.target.value)}
                placeholder="Add notes about call schedule, requirements, custom quotation sent..."
                className="w-full p-3 rounded-lg border border-slate-200 text-xs text-navy focus:outline-none focus:ring-2 focus:ring-royal/30"
              />
              <div className="flex justify-end">
                <Button
                  onClick={handleSaveNotes}
                  variant="primary"
                  size="sm"
                  isLoading={updatingNotes}
                >
                  <Save className="w-3.5 h-3.5 mr-1.5" />
                  <span>Save Notes</span>
                </Button>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-end">
              <Button onClick={() => setSelectedInquiry(null)} variant="outline" size="md">
                Close
              </Button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
