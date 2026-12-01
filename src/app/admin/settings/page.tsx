'use client';

import React, { useEffect, useState } from 'react';
import { SiteSettings, ConsultantProfileSettings } from '@/lib/types';
import { Button } from '@/components/ui/Button';
import { Save, CheckCircle2, Upload, UserCheck, Video, Calendar } from 'lucide-react';

const DEFAULT_CONSULTANT_PROFILE: ConsultantProfileSettings = {
  name: 'Sam Harrison',
  role: 'Principal Web Architect',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
  meetingDurationMinutes: 20,
  meetingPlatformLabel: 'Google Meet',
  meetingLink: 'https://meet.google.com/new',
  availableSlots: ['10:00', '11:30', '14:00', '16:30', '17:00', '17:30', '18:00', '18:30', '19:00', '19:30'],
  defaultTimezone: 'Asia/Dhaka',
};

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [slotsText, setSlotsText] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    async function loadSettings() {
      try {
        const res = await fetch('/api/settings');
        const data = await res.json();
        if (data.settings) {
          const consultant = {
            ...DEFAULT_CONSULTANT_PROFILE,
            ...(data.settings.consultantProfile || {}),
          };
          setSettings({
            ...data.settings,
            consultantProfile: consultant,
          });
          setSlotsText((consultant.availableSlots || []).join(', '));
        }
      } catch (err) {
        console.error('Failed to load settings:', err);
      } finally {
        setLoading(false);
      }
    }
    loadSettings();
  }, []);

  const updateConsultantField = <K extends keyof ConsultantProfileSettings>(
    field: K,
    value: ConsultantProfileSettings[K]
  ) => {
    if (!settings) return;
    setSettings({
      ...settings,
      consultantProfile: {
        ...(settings.consultantProfile || DEFAULT_CONSULTANT_PROFILE),
        [field]: value,
      },
    });
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingAvatar(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (res.ok && data.url) {
        updateConsultantField('avatarUrl', data.url);
      }
    } catch (err) {
      console.error('Failed to upload avatar:', err);
    } finally {
      setUploadingAvatar(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setSaving(true);
    setSuccess(false);

    const parsedSlots = slotsText
      .split(',')
      .map((s) => s.trim())
      .filter((s) => /^\d{2}:\d{2}$/.test(s));

    const payload: SiteSettings = {
      ...settings,
      consultantProfile: {
        ...(settings.consultantProfile || DEFAULT_CONSULTANT_PROFILE),
        availableSlots: parsedSlots.length > 0 ? parsedSlots : DEFAULT_CONSULTANT_PROFILE.availableSlots,
      },
    };

    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setSettings(payload);
        setSuccess(true);
        setTimeout(() => setSuccess(false), 4000);
      }
    } catch (err) {
      console.error('Failed to save settings:', err);
    } finally {
      setSaving(false);
    }
  };

  if (loading || !settings) {
    return <div className="p-8 text-center text-xs text-slate-400">Loading website settings...</div>;
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="font-heading font-black text-2xl sm:text-3xl text-navy">
          Website & SEO Settings
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Configure agency brand identity, contacts, international office locations, and metadata.
        </p>
      </div>

      {success && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>Agency settings saved successfully to database!</span>
        </div>
      )}

      <form onSubmit={handleSave} className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm space-y-6">
        
        {/* Brand Information */}
        <div className="space-y-4">
          <h3 className="font-heading font-black text-lg text-navy pb-2 border-b border-slate-100">
            Brand Identity & Positioning
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Agency Name
              </label>
              <input
                type="text"
                value={settings.agencyName}
                onChange={(e) => setSettings({ ...settings, agencyName: e.target.value })}
                className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm text-navy"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Tagline
              </label>
              <input
                type="text"
                value={settings.tagline}
                onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
                className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm text-navy"
              />
            </div>
          </div>
        </div>

        {/* Contact info */}
        <div className="space-y-4">
          <h3 className="font-heading font-black text-lg text-navy pb-2 border-b border-slate-100">
            Agency Communication Channels
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Contact Email
              </label>
              <input
                type="email"
                value={settings.contactEmail}
                onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })}
                className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm text-navy"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Contact Phone
              </label>
              <input
                type="text"
                value={settings.contactPhone}
                onChange={(e) => setSettings({ ...settings, contactPhone: e.target.value })}
                className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm text-navy"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Office Locations &amp; International Operations Description
              </label>
              <input
                type="text"
                value={settings.officeLocation}
                onChange={(e) => setSettings({ ...settings, officeLocation: e.target.value })}
                className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm text-navy"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Working Hours
              </label>
              <input
                type="text"
                value={settings.workingHours || ''}
                onChange={(e) => setSettings({ ...settings, workingHours: e.target.value })}
                placeholder="Mon - Fri: 9:00 AM - 6:00 PM EST"
                className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm text-navy"
              />
            </div>
          </div>

          {/* Direct Channels & Social Links */}
          <div className="pt-3 border-t border-slate-100 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
              Direct Channels &amp; Social Profiles (Synced to Homepage Bento Grid)
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {(
                [
                  { key: 'twitter', label: 'Twitter / X URL' },
                  { key: 'instagram', label: 'Instagram URL' },
                  { key: 'linkedin', label: 'LinkedIn URL' },
                  { key: 'github', label: 'GitHub URL' },
                  { key: 'dribbble', label: 'Dribbble URL' },
                ] as const
              ).map(({ key, label }) => (
                <div key={key}>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">
                    {label}
                  </label>
                  <input
                    type="url"
                    value={settings.socials?.[key] || ''}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        socials: { ...(settings.socials || {}), [key]: e.target.value },
                      })
                    }
                    placeholder="https://..."
                    className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs text-navy"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Consultation Host Profile & Meeting Link */}
        <div className="space-y-4 pt-2">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <div>
              <h3 className="font-heading font-black text-lg text-navy flex items-center gap-2">
                <UserCheck className="w-5 h-5 text-royal" />
                <span>Consultation Host Profile &amp; Calendar Settings</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Shown on the left side of the booking calendar across all service &amp; platform pages.
              </p>
            </div>
          </div>

          {/* Avatar Upload & Preview */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200/80">
            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white shadow-md bg-slate-200 shrink-0">
              {settings.consultantProfile?.avatarUrl ? (
                <img
                  src={settings.consultantProfile.avatarUrl}
                  alt={settings.consultantProfile.name || 'Host Avatar'}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-400 font-bold text-lg">
                  M
                </div>
              )}
            </div>

            <div className="flex-1 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 text-xs font-bold text-navy cursor-pointer transition-colors shadow-xs">
                  <Upload className="w-3.5 h-3.5 text-royal" />
                  <span>{uploadingAvatar ? 'Uploading Photo...' : 'Upload Host Photo'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarUpload}
                    disabled={uploadingAvatar}
                    className="hidden"
                  />
                </label>
                <span className="text-[11px] text-slate-400">or paste image URL below</span>
              </div>

              <input
                type="text"
                value={settings.consultantProfile?.avatarUrl || ''}
                onChange={(e) => updateConsultantField('avatarUrl', e.target.value)}
                placeholder="https://..."
                className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs text-navy bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Host / Consultant Name
              </label>
              <input
                type="text"
                value={settings.consultantProfile?.name || ''}
                onChange={(e) => updateConsultantField('name', e.target.value)}
                placeholder="e.g. Raihan Rana"
                className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm text-navy"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Host Title / Role
              </label>
              <input
                type="text"
                value={settings.consultantProfile?.role || ''}
                onChange={(e) => updateConsultantField('role', e.target.value)}
                placeholder="e.g. Founder & Principal Architect"
                className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm text-navy"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Meeting Platform
              </label>
              <input
                type="text"
                value={settings.consultantProfile?.meetingPlatformLabel || ''}
                onChange={(e) => updateConsultantField('meetingPlatformLabel', e.target.value)}
                placeholder="Google Meet"
                className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm text-navy"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Duration (Minutes)
              </label>
              <select
                value={settings.consultantProfile?.meetingDurationMinutes || 20}
                onChange={(e) =>
                  updateConsultantField('meetingDurationMinutes', Number(e.target.value))
                }
                className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm text-navy bg-white"
              >
                <option value={15}>15 Minutes</option>
                <option value={20}>20 Minutes</option>
                <option value={30}>30 Minutes</option>
                <option value={45}>45 Minutes</option>
                <option value={60}>60 Minutes</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Default Timezone
              </label>
              <select
                value={settings.consultantProfile?.defaultTimezone || 'Asia/Dhaka'}
                onChange={(e) => updateConsultantField('defaultTimezone', e.target.value)}
                className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm text-navy bg-white"
              >
                <option value="Asia/Dhaka">Asia/Dhaka</option>
                <option value="America/New_York">America/New_York</option>
                <option value="Europe/London">Europe/London</option>
                <option value="Asia/Dubai">Asia/Dubai</option>
                <option value="America/Los_Angeles">America/Los_Angeles</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1 flex items-center gap-1.5">
                <Video className="w-3.5 h-3.5 text-emerald-600" />
                <span>Google Meet / Cal.com Meeting URL</span>
              </label>
              <input
                type="url"
                value={settings.consultantProfile?.meetingLink || ''}
                onChange={(e) => updateConsultantField('meetingLink', e.target.value)}
                placeholder="https://meet.google.com/xxx-yyyy-zzz or https://cal.com/..."
                className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm text-navy"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-royal" />
                <span>Daily Time Slots (24h, comma-separated)</span>
              </label>
              <input
                type="text"
                value={slotsText}
                onChange={(e) => setSlotsText(e.target.value)}
                placeholder="10:00, 11:30, 14:00, 16:30, 18:00, 19:30"
                className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs font-mono text-navy"
              />
            </div>
          </div>
        </div>

        {/* Global SEO */}
        <div className="space-y-4">
          <h3 className="font-heading font-black text-lg text-navy pb-2 border-b border-slate-100">
            Default Search Engine Metadata
          </h3>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Default Meta Title
            </label>
            <input
              type="text"
              value={settings.seo?.defaultTitle}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  seo: { ...settings.seo, defaultTitle: e.target.value },
                })
              }
              className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm text-navy"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Default Meta Description
            </label>
            <textarea
              rows={3}
              value={settings.seo?.defaultDescription}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  seo: { ...settings.seo, defaultDescription: e.target.value },
                })
              }
              className="w-full p-3 rounded-lg border border-slate-200 text-xs text-navy"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex justify-end">
          <Button type="submit" variant="primary" size="lg" isLoading={saving}>
            <Save className="w-4 h-4 mr-2" />
            <span>Save All Agency Settings</span>
          </Button>
        </div>

      </form>
    </div>
  );
}
