'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ConsultationBooking, ConsultationStatus } from '@/lib/types';
import { Button } from '@/components/ui/Button';
import {
  CalendarClock,
  Search,
  CheckCircle2,
  Clock,
  Video,
  Mail,
  User,
  Trash2,
  RefreshCw,
  ExternalLink,
  X,
  Save,
  Settings,
  Ban,
} from 'lucide-react';

const STATUS_TABS: ('All' | ConsultationStatus)[] = [
  'All',
  'Pending',
  'Confirmed',
  'Rescheduled',
  'Completed',
  'Cancelled',
];

const STATUS_STYLES: Record<ConsultationStatus, string> = {
  Pending: 'bg-amber-50 text-amber-800 border-amber-200',
  Confirmed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Rescheduled: 'bg-blue-50 text-[#0000FF] border-blue-200',
  Completed: 'bg-slate-100 text-slate-700 border-slate-200',
  Cancelled: 'bg-rose-50 text-rose-700 border-rose-200',
};

export default function AdminConsultationsPage() {
  const [consultations, setConsultations] = useState<ConsultationBooking[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'All' | ConsultationStatus>('All');
  const [search, setSearch] = useState('');

  // Reschedule / Detail Modal state
  const [selected, setSelected] = useState<ConsultationBooking | null>(null);
  const [editDateKey, setEditDateKey] = useState('');
  const [editTimeSlot, setEditTimeSlot] = useState('');
  const [editMeetingLink, setEditMeetingLink] = useState('');
  const [editNotes, setEditNotes] = useState('');
  const [editStatus, setEditStatus] = useState<ConsultationStatus>('Confirmed');
  const [savingModal, setSavingModal] = useState(false);
  const [modalError, setModalError] = useState<string | null>(null);

  const fetchConsultations = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/consultations');
      const data = await res.json();
      if (data.consultations) {
        setConsultations(data.consultations);
      }
    } catch (err) {
      console.error('Failed to load consultations:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConsultations();
  }, []);

  const updateBooking = async (
    id: string,
    payload: Partial<{
      status: ConsultationStatus;
      dateKey: string;
      timeSlot: string;
      meetingLink: string;
      adminNotes: string;
    }>
  ) => {
    const res = await fetch(`/api/consultations/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || 'Failed to update consultation');
    }
    if (data.consultation) {
      setConsultations((prev) =>
        prev.map((item) =>
          (item._id || item.id) === id ? data.consultation : item
        )
      );
    }
    return data.consultation;
  };

  const handleQuickStatus = async (id: string, status: ConsultationStatus) => {
    try {
      await updateBooking(id, { status });
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this consultation booking permanently?')) return;
    try {
      const res = await fetch(`/api/consultations/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setConsultations((prev) =>
          prev.filter((c) => (c._id || c.id) !== id)
        );
        if (selected && (selected._id || selected.id) === id) {
          setSelected(null);
        }
      }
    } catch (err) {
      console.error('Error deleting consultation:', err);
    }
  };

  const openManageModal = (item: ConsultationBooking, defaultStatus?: ConsultationStatus) => {
    setSelected(item);
    setEditDateKey(item.dateKey);
    setEditTimeSlot(item.timeSlot);
    setEditMeetingLink(item.meetingLink);
    setEditNotes(item.adminNotes || '');
    setEditStatus(defaultStatus || item.status);
    setModalError(null);
  };

  const handleSaveModal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    const id = (selected._id || selected.id)!;
    setSavingModal(true);
    setModalError(null);
    try {
      await updateBooking(id, {
        status: editStatus,
        dateKey: editDateKey,
        timeSlot: editTimeSlot,
        meetingLink: editMeetingLink,
        adminNotes: editNotes,
      });
      setSelected(null);
    } catch (err: any) {
      setModalError(err.message);
    } finally {
      setSavingModal(false);
    }
  };

  const filtered = consultations.filter((c) => {
    if (activeTab !== 'All' && c.status !== activeTab) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        c.clientName.toLowerCase().includes(q) ||
        c.clientEmail.toLowerCase().includes(q) ||
        c.bookingCode.toLowerCase().includes(q) ||
        c.platformName.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const pendingCount = consultations.filter((c) => c.status === 'Pending').length;
  const confirmedCount = consultations.filter((c) => c.status === 'Confirmed' || c.status === 'Rescheduled').length;
  const completedCount = consultations.filter((c) => c.status === 'Completed').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-black text-2xl sm:text-3xl text-navy flex items-center gap-2.5">
            <CalendarClock className="w-7 h-7 text-[#0000FF]" />
            <span>Consultation Bookings</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Confirm, complete, reschedule, or manage strategy calls booked across platform pages.
          </p>
        </div>

        <Link
          href="/admin/settings"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-[#0000FF] text-xs font-bold text-navy shadow-xs transition-colors"
        >
          <Settings className="w-4 h-4 text-[#0000FF]" />
          <span>Edit Host Profile &amp; Slots</span>
        </Link>
      </div>

      {/* KPI Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
          <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">
            Total Bookings
          </span>
          <strong className="text-2xl font-heading font-black text-navy mt-1 block">
            {consultations.length}
          </strong>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-amber-200/80 shadow-xs">
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-600 block">
            Pending Confirmation
          </span>
          <strong className="text-2xl font-heading font-black text-amber-700 mt-1 block">
            {pendingCount}
          </strong>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-emerald-200/80 shadow-xs">
          <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-600 block">
            Confirmed / Upcoming
          </span>
          <strong className="text-2xl font-heading font-black text-emerald-700 mt-1 block">
            {confirmedCount}
          </strong>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
          <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">
            Completed Calls
          </span>
          <strong className="text-2xl font-heading font-black text-navy mt-1 block">
            {completedCount}
          </strong>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {STATUS_TABS.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${
                  active
                    ? 'bg-[#0000FF] text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search client, email, CALL-ID..."
            className="w-full h-9 pl-9 pr-3 rounded-lg border border-slate-200 text-xs text-navy focus:outline-none focus:border-[#0000FF]"
          />
        </div>
      </div>

      {/* Bookings List */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-xs font-mono text-slate-400">
            Loading scheduled consultations...
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center space-y-2">
            <CalendarClock className="w-10 h-10 text-slate-300 mx-auto" />
            <p className="text-sm font-bold text-navy">No consultation bookings found</p>
            <p className="text-xs text-slate-500">
              Bookings created on Custom, Wix Studio, Squarespace, or SEO pages will appear here automatically.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {filtered.map((item) => {
              const id = (item._id || item.id)!;
              return (
                <div
                  key={id}
                  className="p-5 sm:p-6 flex flex-col xl:flex-row xl:items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors"
                >
                  <div className="space-y-2 flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-xs font-black px-2.5 py-0.5 rounded-md bg-slate-900 text-[#FFFF00]">
                        {item.bookingCode}
                      </span>
                      <span
                        className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                          STATUS_STYLES[item.status]
                        }`}
                      >
                        {item.status}
                      </span>
                      <span className="text-xs font-semibold text-[#0000FF] bg-blue-50 px-2.5 py-0.5 rounded-full">
                        {item.platformName}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-sm">
                      <span className="font-bold text-navy flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-slate-400" />
                        <span>{item.clientName}</span>
                      </span>
                      <a
                        href={`mailto:${item.clientEmail}`}
                        className="text-xs text-slate-600 hover:text-[#0000FF] flex items-center gap-1.5"
                      >
                        <Mail className="w-3.5 h-3.5 text-slate-400" />
                        <span>{item.clientEmail}</span>
                      </a>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-600">
                      <span className="inline-flex items-center gap-1.5 font-bold text-navy">
                        <Clock className="w-3.5 h-3.5 text-emerald-600" />
                        <span>
                          {item.dateKey} &bull; {item.timeSlot} ({item.timezone}) &bull; {item.durationMinutes}m
                        </span>
                      </span>

                      <a
                        href={item.meetingLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-emerald-700 hover:underline font-semibold"
                      >
                        <Video className="w-3.5 h-3.5" />
                        <span>Meeting Room</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>

                    {item.projectNotes && (
                      <p className="text-xs text-slate-500 bg-slate-50 border border-slate-100 rounded-lg px-3 py-2 max-w-3xl">
                        {item.projectNotes}
                      </p>
                    )}
                  </div>

                  {/* Quick Actions */}
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {item.status !== 'Confirmed' && item.status !== 'Completed' && (
                      <button
                        type="button"
                        onClick={() => handleQuickStatus(id, 'Confirmed')}
                        className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1 transition-colors"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Confirm</span>
                      </button>
                    )}

                    {item.status !== 'Completed' && item.status !== 'Cancelled' && (
                      <button
                        type="button"
                        onClick={() => handleQuickStatus(id, 'Completed')}
                        className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-black text-white text-xs font-bold transition-colors"
                      >
                        Mark Complete
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => openManageModal(item, 'Rescheduled')}
                      className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-[#0000FF] text-navy text-xs font-bold inline-flex items-center gap-1 transition-colors"
                    >
                      <RefreshCw className="w-3.5 h-3.5 text-[#0000FF]" />
                      <span>Reschedule / Edit</span>
                    </button>

                    {item.status !== 'Cancelled' && (
                      <button
                        type="button"
                        onClick={() => handleQuickStatus(id, 'Cancelled')}
                        className="px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold inline-flex items-center gap-1 transition-colors"
                        title="Cancel consultation & release slot"
                      >
                        <Ban className="w-3.5 h-3.5" />
                        <span>Cancel</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => handleDelete(id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                      title="Delete record"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Reschedule / Details Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <span className="text-[11px] font-mono font-bold text-[#0000FF] uppercase">
                  {selected.bookingCode} &bull; {selected.clientName}
                </span>
                <h3 className="font-heading font-black text-lg text-navy">
                  Manage &amp; Reschedule Consultation
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveModal} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Date (YYYY-MM-DD)
                  </label>
                  <input
                    type="date"
                    required
                    value={editDateKey}
                    onChange={(e) => setEditDateKey(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs font-mono text-navy"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                    Time Slot (HH:mm)
                  </label>
                  <input
                    type="time"
                    required
                    value={editTimeSlot}
                    onChange={(e) => setEditTimeSlot(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs font-mono text-navy"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                  Booking Status
                </label>
                <select
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value as ConsultationStatus)}
                  className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs font-semibold text-navy bg-white"
                >
                  <option value="Pending">Pending</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Rescheduled">Rescheduled</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled (Releases Slot)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                  Meeting Room Link
                </label>
                <input
                  type="url"
                  value={editMeetingLink}
                  onChange={(e) => setEditMeetingLink(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs text-navy"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                  Internal Admin Notes
                </label>
                <textarea
                  rows={3}
                  value={editNotes}
                  onChange={(e) => setEditNotes(e.target.value)}
                  placeholder="Call agenda, preparation notes, client outcome..."
                  className="w-full p-3 rounded-lg border border-slate-200 text-xs text-navy"
                />
              </div>

              {modalError && (
                <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700">
                  {modalError}
                </div>
              )}

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <Button type="button" variant="outline" size="sm" onClick={() => setSelected(null)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary" size="sm" isLoading={savingModal}>
                  <Save className="w-3.5 h-3.5 mr-1.5" />
                  <span>Save Changes</span>
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
