'use client';

import React, { useEffect, useState } from 'react';
import { SiteSettings } from '@/lib/types';
import { Button } from '@/components/ui/Button';
import { Save, CheckCircle2, Shield, Globe } from 'lucide-react';

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    async function loadSettings() {
      try {
        const res = await fetch('/api/settings');
        const data = await res.json();
        if (data.settings) {
          setSettings(data.settings);
        }
      } catch (err) {
        console.error('Failed to load settings:', err);
      } finally {
        setLoading(false);
      }
    }
    loadSettings();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setSaving(true);
    setSuccess(false);

    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });

      if (res.ok) {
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

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Office Locations & International Operations Description
            </label>
            <input
              type="text"
              value={settings.officeLocation}
              onChange={(e) => setSettings({ ...settings, officeLocation: e.target.value })}
              className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm text-navy"
            />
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
