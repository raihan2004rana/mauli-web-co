'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  SiteContentData,
  INITIAL_SITE_CONTENT,
  BentoPlatformCardConfig,
} from '@/lib/site-content';
import { Button } from '@/components/ui/Button';
import {
  Save,
  CheckCircle2,
  LayoutGrid,
  Layers,
  Sparkles,
  PanelBottom,
  Plus,
  Trash2,
  Upload,
  ExternalLink,
  RotateCcw,
} from 'lucide-react';

type CmsTab = 'bento' | 'platforms' | 'about' | 'chrome';
type PlatformId = 'custom' | 'wix' | 'squarespace' | 'seo';

export default function AdminFrontendContentPage() {
  const [content, setContent] = useState<SiteContentData>(INITIAL_SITE_CONTENT);
  const [activeTab, setActiveTab] = useState<CmsTab>('bento');
  const [activePlatform, setActivePlatform] = useState<PlatformId>('custom');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch('/api/site-content');
        const data = await res.json();
        if (res.ok && data.content) {
          setContent(data.content);
        }
      } catch (err) {
        console.error('Failed to load site content:', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const handleSave = async () => {
    setSaving(true);
    setSavedNotice(false);
    try {
      const res = await fetch('/api/site-content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(content),
      });
      if (res.ok) {
        setSavedNotice(true);
        setTimeout(() => setSavedNotice(false), 3500);
      }
    } catch (err) {
      console.error('Failed to save site content:', err);
    } finally {
      setSaving(false);
    }
  };

  const handleImageUpload = async (
    file: File | undefined,
    key: string,
    onUrl: (url: string) => void
  ) => {
    if (!file) return;
    setUploadingKey(key);
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch('/api/upload', { method: 'POST', body: formData });
      const data = await res.json();
      if (res.ok && data.url) {
        onUrl(data.url);
      }
    } catch (err) {
      console.error('Upload failed:', err);
    } finally {
      setUploadingKey(null);
    }
  };

  const updateBentoCard = (
    cardKey: 'customCard' | 'wixCard' | 'squarespaceCard' | 'seoCard',
    field: keyof BentoPlatformCardConfig,
    value: string
  ) => {
    setContent((prev) => ({
      ...prev,
      bento: {
        ...prev.bento,
        [cardKey]: {
          ...prev.bento[cardKey],
          [field]: value,
        },
      },
    }));
  };

  const currentPlatform = content.platforms[activePlatform];

  const updatePlatformField = <K extends keyof typeof currentPlatform>(
    field: K,
    value: (typeof currentPlatform)[K]
  ) => {
    setContent((prev) => ({
      ...prev,
      platforms: {
        ...prev.platforms,
        [activePlatform]: {
          ...prev.platforms[activePlatform],
          [field]: value,
        },
      },
    }));
  };

  if (loading) {
    return (
      <div className="p-10 text-center text-xs font-mono text-slate-400">
        Loading Frontend CMS configuration...
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-6xl">
      {/* Top Sticky Action Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <h1 className="font-heading font-black text-2xl sm:text-3xl text-navy">
            Full Frontend Content CMS
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Control every section, headline, showcase, pricing tier, and footer copy live from here.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href={
              activeTab === 'bento'
                ? '/'
                : activeTab === 'platforms'
                ? `/platform/${activePlatform}`
                : activeTab === 'about'
                ? '/about'
                : '/services'
            }
            target="_blank"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-navy transition-colors"
          >
            <span>Preview Live</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => {
              if (confirm('Reset current unsaved editor fields to factory defaults?')) {
                setContent(INITIAL_SITE_CONTENT);
              }
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-600"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Defaults</span>
          </button>

          <Button
            type="button"
            variant="primary"
            size="md"
            isLoading={saving}
            onClick={handleSave}
          >
            <Save className="w-4 h-4 mr-1.5" />
            <span>Publish Changes</span>
          </Button>
        </div>
      </div>

      {savedNotice && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2 shadow-xs">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>All frontend content changes published live to database!</span>
        </div>
      )}

      {/* Main CMS Section Tabs */}
      <div className="flex flex-wrap items-center gap-2 bg-white p-2 rounded-2xl border border-slate-200 shadow-xs">
        {[
          { id: 'bento', label: 'Homepage Bento Grid', icon: LayoutGrid },
          { id: 'platforms', label: 'Platform Pages (/custom, /wix, /squarespace, /seo)', icon: Layers },
          { id: 'about', label: 'Studio / About Page', icon: Sparkles },
          { id: 'chrome', label: 'Header & Footer', icon: PanelBottom },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as CmsTab)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                active
                  ? 'bg-[#0000FF] text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* ================================================================ */}
      {/* TAB 1: HOMEPAGE BENTO GRID                                       */}
      {/* ================================================================ */}
      {activeTab === 'bento' && (
        <div className="space-y-6">
          {/* Top Bar, Brand Hub & Hello Card */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
              <h3 className="font-heading font-black text-base text-navy pb-2 border-b border-slate-100">
                Top Bar &amp; Brand Navigation Hub (Card 1)
              </h3>
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
                  Top Context Ticker
                </label>
                <input
                  type="text"
                  value={content.bento.tickerBrand}
                  onChange={(e) =>
                    setContent({ ...content, bento: { ...content.bento, tickerBrand: e.target.value } })
                  }
                  className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs text-navy"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
                    Brand Title
                  </label>
                  <input
                    type="text"
                    value={content.bento.brandTitle}
                    onChange={(e) =>
                      setContent({ ...content, bento: { ...content.bento, brandTitle: e.target.value } })
                    }
                    className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs text-navy"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
                    Brand Subtitle
                  </label>
                  <input
                    type="text"
                    value={content.bento.brandSubtitle}
                    onChange={(e) =>
                      setContent({ ...content, bento: { ...content.bento, brandSubtitle: e.target.value } })
                    }
                    className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs text-navy"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
                    Bottom Label
                  </label>
                  <input
                    type="text"
                    value={content.bento.studioLabel}
                    onChange={(e) =>
                      setContent({ ...content, bento: { ...content.bento, studioLabel: e.target.value } })
                    }
                    className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs text-navy"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
                    Direct Channels Reply Badge
                  </label>
                  <input
                    type="text"
                    value={content.bento.directReplyBadge}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        bento: { ...content.bento, directReplyBadge: e.target.value },
                      })
                    }
                    className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs text-navy"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
                  Studio Watermark Copy
                </label>
                <input
                  type="text"
                  value={content.bento.studioTagline}
                  onChange={(e) =>
                    setContent({ ...content, bento: { ...content.bento, studioTagline: e.target.value } })
                  }
                  className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs text-navy"
                />
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
              <h3 className="font-heading font-black text-base text-navy pb-2 border-b border-slate-100">
                Hello Bio Card (Card 3)
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
                    Greeting Title
                  </label>
                  <input
                    type="text"
                    value={content.bento.helloTitle}
                    onChange={(e) =>
                      setContent({ ...content, bento: { ...content.bento, helloTitle: e.target.value } })
                    }
                    className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs text-navy"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
                    Availability Pill
                  </label>
                  <input
                    type="text"
                    value={content.bento.helloAvailability}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        bento: { ...content.bento, helloAvailability: e.target.value },
                      })
                    }
                    className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs text-navy"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
                  Studio Introduction Copy
                </label>
                <textarea
                  rows={4}
                  value={content.bento.helloBio}
                  onChange={(e) =>
                    setContent({ ...content, bento: { ...content.bento, helloBio: e.target.value } })
                  }
                  className="w-full p-3 rounded-lg border border-slate-200 text-xs text-navy"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
                  CTA Label
                </label>
                <input
                  type="text"
                  value={content.bento.helloCtaText}
                  onChange={(e) =>
                    setContent({ ...content, bento: { ...content.bento, helloCtaText: e.target.value } })
                  }
                  className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs text-navy"
                />
              </div>
            </div>
          </div>

          {/* 4 Colored Platform Cards on Homepage */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {(
              [
                { key: 'customCard', label: 'Card 2: Custom Next.js (#0000FF)', dot: 'bg-[#0000FF]' },
                { key: 'wixCard', label: 'Card 5: Wix Studio (#CCFF00)', dot: 'bg-[#CCFF00]' },
                { key: 'squarespaceCard', label: 'Card 6: Squarespace (#FFFF00)', dot: 'bg-[#FFFF00]' },
                { key: 'seoCard', label: 'Card 7: SEO & Speed (#181B1F)', dot: 'bg-[#181B1F]' },
              ] as const
            ).map(({ key, label, dot }) => {
              const card = content.bento[key];
              return (
                <div key={key} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-3">
                  <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
                    <span className={`w-3 h-3 rounded-full ${dot} border border-black/15`} />
                    <h4 className="font-heading font-black text-sm text-navy">{label}</h4>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Badge</label>
                      <input
                        type="text"
                        value={card.badge}
                        onChange={(e) => updateBentoCard(key, 'badge', e.target.value)}
                        className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs text-navy"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Price Value</label>
                      <input
                        type="text"
                        value={card.priceValue}
                        onChange={(e) => updateBentoCard(key, 'priceValue', e.target.value)}
                        className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-bold text-navy"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Card Headline</label>
                    <input
                      type="text"
                      value={card.title}
                      onChange={(e) => updateBentoCard(key, 'title', e.target.value)}
                      className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs text-navy"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Description</label>
                    <textarea
                      rows={2}
                      value={card.description}
                      onChange={(e) => updateBentoCard(key, 'description', e.target.value)}
                      className="w-full p-2.5 rounded-lg border border-slate-200 text-xs text-navy"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Price Label</label>
                      <input
                        type="text"
                        value={card.priceLabel}
                        onChange={(e) => updateBentoCard(key, 'priceLabel', e.target.value)}
                        className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs text-navy"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">CTA / Meta Text</label>
                      <input
                        type="text"
                        value={card.ctaText}
                        onChange={(e) => {
                          updateBentoCard(key, 'ctaText', e.target.value);
                          updateBentoCard(key, 'metaText', e.target.value);
                        }}
                        className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs text-navy"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ================================================================ */}
      {/* TAB 2: DEDICATED PLATFORM HUB PAGES                              */}
      {/* ================================================================ */}
      {activeTab === 'platforms' && (
        <div className="space-y-6">
          {/* Platform Switcher */}
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'custom', label: 'Custom Next.js (/platform/custom)' },
                { id: 'wix', label: 'Wix Studio (/platform/wix)' },
                { id: 'squarespace', label: 'Squarespace (/platform/squarespace)' },
                { id: 'seo', label: 'SEO & Speed (/platform/seo)' },
              ] as const
            ).map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setActivePlatform(p.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold border transition-all ${
                  activePlatform === p.id
                    ? 'bg-navy text-white border-navy shadow-xs'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-navy'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          {/* Hero Copy & Specs */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
            <h3 className="font-heading font-black text-base text-navy pb-2 border-b border-slate-100">
              Hero Copy &amp; Benchmark Specs ({currentPlatform.name})
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">Platform Name</label>
                <input
                  type="text"
                  value={currentPlatform.name}
                  onChange={(e) => updatePlatformField('name', e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs text-navy"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">Hero Badge</label>
                <input
                  type="text"
                  value={currentPlatform.badge}
                  onChange={(e) => updatePlatformField('badge', e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs text-navy"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">Tagline</label>
                <input
                  type="text"
                  value={currentPlatform.tagline}
                  onChange={(e) => updatePlatformField('tagline', e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs text-navy"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">Hero Headline</label>
              <input
                type="text"
                value={currentPlatform.headline}
                onChange={(e) => updatePlatformField('headline', e.target.value)}
                className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs text-navy font-semibold"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">Hero Subheadline</label>
              <textarea
                rows={2}
                value={currentPlatform.subheadline}
                onChange={(e) => updatePlatformField('subheadline', e.target.value)}
                className="w-full p-3 rounded-lg border border-slate-200 text-xs text-navy"
              />
            </div>

            {/* 4 Specs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
              {currentPlatform.specs.map((spec, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <input
                    type="text"
                    value={spec.label}
                    onChange={(e) => {
                      const next = [...currentPlatform.specs];
                      next[idx] = { ...spec, label: e.target.value };
                      updatePlatformField('specs', next);
                    }}
                    placeholder="Label"
                    className="w-full h-8 px-2.5 rounded border border-slate-200 text-[11px] font-mono bg-white"
                  />
                  <input
                    type="text"
                    value={spec.value}
                    onChange={(e) => {
                      const next = [...currentPlatform.specs];
                      next[idx] = { ...spec, value: e.target.value };
                      updatePlatformField('specs', next);
                    }}
                    placeholder="Value"
                    className="w-full h-8 px-2.5 rounded border border-slate-200 text-xs font-bold bg-white"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Showcase Projects for Platform */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="font-heading font-black text-base text-navy">
                Showcase Projects ({currentPlatform.projects.length})
              </h3>
              <button
                type="button"
                onClick={() =>
                  updatePlatformField('projects', [
                    ...currentPlatform.projects,
                    {
                      title: 'New Flagship Project',
                      category: currentPlatform.name,
                      shortDesc: 'Concise description of outcomes and design direction.',
                      image:
                        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
                      metrics: '100/100 Performance',
                      technologies: ['Architecture', 'Design System'],
                      link: '/portfolio',
                    },
                  ])
                }
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0000FF] text-white text-xs font-bold"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Showcase Card</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {currentPlatform.projects.map((proj, idx) => (
                <div key={idx} className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono font-bold text-slate-500">
                      Project #{idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updatePlatformField(
                          'projects',
                          currentPlatform.projects.filter((_, i) => i !== idx)
                        )
                      }
                      className="text-rose-600 hover:text-rose-800 text-xs inline-flex items-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Remove</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      value={proj.title}
                      onChange={(e) => {
                        const next = [...currentPlatform.projects];
                        next[idx] = { ...proj, title: e.target.value };
                        updatePlatformField('projects', next);
                      }}
                      placeholder="Project Title"
                      className="h-9 px-2.5 rounded-lg border border-slate-200 text-xs font-bold bg-white"
                    />
                    <input
                      type="text"
                      value={proj.category}
                      onChange={(e) => {
                        const next = [...currentPlatform.projects];
                        next[idx] = { ...proj, category: e.target.value };
                        updatePlatformField('projects', next);
                      }}
                      placeholder="Category"
                      className="h-9 px-2.5 rounded-lg border border-slate-200 text-xs bg-white"
                    />
                  </div>

                  <textarea
                    rows={2}
                    value={proj.shortDesc}
                    onChange={(e) => {
                      const next = [...currentPlatform.projects];
                      next[idx] = { ...proj, shortDesc: e.target.value };
                      updatePlatformField('projects', next);
                    }}
                    placeholder="Short Description"
                    className="w-full p-2.5 rounded-lg border border-slate-200 text-xs bg-white"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      value={proj.metrics}
                      onChange={(e) => {
                        const next = [...currentPlatform.projects];
                        next[idx] = { ...proj, metrics: e.target.value };
                        updatePlatformField('projects', next);
                      }}
                      placeholder="Impact Metric"
                      className="h-9 px-2.5 rounded-lg border border-slate-200 text-xs bg-white"
                    />
                    <input
                      type="text"
                      value={proj.link}
                      onChange={(e) => {
                        const next = [...currentPlatform.projects];
                        next[idx] = { ...proj, link: e.target.value };
                        updatePlatformField('projects', next);
                      }}
                      placeholder="/portfolio/slug"
                      className="h-9 px-2.5 rounded-lg border border-slate-200 text-xs font-mono bg-white"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                    <input
                      type="text"
                      value={proj.image}
                      onChange={(e) => {
                        const next = [...currentPlatform.projects];
                        next[idx] = { ...proj, image: e.target.value };
                        updatePlatformField('projects', next);
                      }}
                      placeholder="Cover Image URL"
                      className="flex-1 min-w-0 h-9 px-2.5 rounded-lg border border-slate-200 text-xs bg-white"
                    />
                    <label className="px-3 h-9 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer shrink-0">
                      <Upload className="w-3.5 h-3.5 text-[#0000FF]" />
                      <span>{uploadingKey === `proj-${idx}` ? '...' : 'Upload'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          handleImageUpload(e.target.files?.[0], `proj-${idx}`, (url) => {
                            const next = [...currentPlatform.projects];
                            next[idx] = { ...proj, image: url };
                            updatePlatformField('projects', next);
                          })
                        }
                      />
                    </label>
                  </div>

                  <input
                    type="text"
                    value={proj.technologies.join(', ')}
                    onChange={(e) => {
                      const next = [...currentPlatform.projects];
                      next[idx] = {
                        ...proj,
                        technologies: e.target.value
                          .split(',')
                          .map((t) => t.trim())
                          .filter(Boolean),
                      };
                      updatePlatformField('projects', next);
                    }}
                    placeholder="Comma-separated tech stack"
                    className="w-full h-9 px-2.5 rounded-lg border border-slate-200 text-[11px] font-mono bg-white"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Pricing Packages */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
            <h3 className="font-heading font-black text-base text-navy pb-2 border-b border-slate-100">
              Platform Fixed-Price Packages ({currentPlatform.pricing.length})
            </h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {currentPlatform.pricing.map((pkg, idx) => (
                <div key={idx} className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      value={pkg.tier}
                      onChange={(e) => {
                        const next = [...currentPlatform.pricing];
                        next[idx] = { ...pkg, tier: e.target.value };
                        updatePlatformField('pricing', next);
                      }}
                      placeholder="Package Tier Title"
                      className="h-9 px-2.5 rounded-lg border border-slate-200 text-xs font-bold bg-white"
                    />
                    <input
                      type="number"
                      value={pkg.price}
                      onChange={(e) => {
                        const next = [...currentPlatform.pricing];
                        next[idx] = { ...pkg, price: Number(e.target.value) };
                        updatePlatformField('pricing', next);
                      }}
                      placeholder="Price USD"
                      className="h-9 px-2.5 rounded-lg border border-slate-200 text-xs font-bold bg-white"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      value={pkg.timeline}
                      onChange={(e) => {
                        const next = [...currentPlatform.pricing];
                        next[idx] = { ...pkg, timeline: e.target.value };
                        updatePlatformField('pricing', next);
                      }}
                      placeholder="Timeline"
                      className="h-9 px-2.5 rounded-lg border border-slate-200 text-xs bg-white"
                    />
                    <input
                      type="text"
                      value={pkg.revisions}
                      onChange={(e) => {
                        const next = [...currentPlatform.pricing];
                        next[idx] = { ...pkg, revisions: e.target.value };
                        updatePlatformField('pricing', next);
                      }}
                      placeholder="Revisions"
                      className="h-9 px-2.5 rounded-lg border border-slate-200 text-xs bg-white"
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={pkg.description}
                    onChange={(e) => {
                      const next = [...currentPlatform.pricing];
                      next[idx] = { ...pkg, description: e.target.value };
                      updatePlatformField('pricing', next);
                    }}
                    className="w-full p-2.5 rounded-lg border border-slate-200 text-xs bg-white"
                  />
                  <textarea
                    rows={3}
                    value={pkg.features.join('\n')}
                    onChange={(e) => {
                      const next = [...currentPlatform.pricing];
                      next[idx] = {
                        ...pkg,
                        features: e.target.value.split('\n').filter((f) => f.trim()),
                      };
                      updatePlatformField('pricing', next);
                    }}
                    placeholder="One feature per line"
                    className="w-full p-2.5 rounded-lg border border-slate-200 text-[11px] font-mono bg-white"
                  />
                  <div className="grid grid-cols-2 gap-2.5 items-center">
                    <input
                      type="text"
                      value={pkg.purchaseUrl}
                      onChange={(e) => {
                        const next = [...currentPlatform.pricing];
                        next[idx] = { ...pkg, purchaseUrl: e.target.value };
                        updatePlatformField('pricing', next);
                      }}
                      placeholder="Purchase / Contact URL"
                      className="h-9 px-2.5 rounded-lg border border-slate-200 text-xs font-mono bg-white"
                    />
                    <label className="flex items-center gap-2 text-xs font-semibold text-navy cursor-pointer">
                      <input
                        type="checkbox"
                        checked={Boolean(pkg.isPopular)}
                        onChange={(e) => {
                          const next = [...currentPlatform.pricing];
                          next[idx] = { ...pkg, isPopular: e.target.checked };
                          updatePlatformField('pricing', next);
                        }}
                      />
                      <span>Recommended Choice Badge</span>
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* FAQs */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="font-heading font-black text-base text-navy">
                Platform FAQs ({currentPlatform.faqs.length})
              </h3>
              <button
                type="button"
                onClick={() =>
                  updatePlatformField('faqs', [
                    ...currentPlatform.faqs,
                    { q: 'New Question?', a: 'Detailed transparent answer.' },
                  ])
                }
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0000FF] text-white text-xs font-bold"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add FAQ</span>
              </button>
            </div>
            <div className="space-y-3">
              {currentPlatform.faqs.map((faq, idx) => (
                <div key={idx} className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2">
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={faq.q}
                      onChange={(e) => {
                        const next = [...currentPlatform.faqs];
                        next[idx] = { ...faq, q: e.target.value };
                        updatePlatformField('faqs', next);
                      }}
                      className="flex-1 h-9 px-3 rounded-lg border border-slate-200 text-xs font-bold bg-white"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        updatePlatformField(
                          'faqs',
                          currentPlatform.faqs.filter((_, i) => i !== idx)
                        )
                      }
                      className="text-rose-600 p-2 hover:bg-rose-50 rounded-lg"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <textarea
                    rows={2}
                    value={faq.a}
                    onChange={(e) => {
                      const next = [...currentPlatform.faqs];
                      next[idx] = { ...faq, a: e.target.value };
                      updatePlatformField('faqs', next);
                    }}
                    className="w-full p-2.5 rounded-lg border border-slate-200 text-xs bg-white"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ================================================================ */}
      {/* TAB 3: STUDIO / ABOUT PAGE                                       */}
      {/* ================================================================ */}
      {activeTab === 'about' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
            <h3 className="font-heading font-black text-base text-navy pb-2 border-b border-slate-100">
              Studio Hero &amp; Metrics (/about)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">Hero Headline</label>
                <input
                  type="text"
                  value={content.about.heroTitle}
                  onChange={(e) =>
                    setContent({ ...content, about: { ...content.about, heroTitle: e.target.value } })
                  }
                  className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs font-bold text-navy"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">Hero CTA Button</label>
                <input
                  type="text"
                  value={content.about.heroCtaText}
                  onChange={(e) =>
                    setContent({ ...content, about: { ...content.about, heroCtaText: e.target.value } })
                  }
                  className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs text-navy"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">Lead Bold Phrase</label>
                <input
                  type="text"
                  value={content.about.heroStatementStrong}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      about: { ...content.about, heroStatementStrong: e.target.value },
                    })
                  }
                  className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs font-bold text-navy"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">Lead Rest Statement</label>
                <input
                  type="text"
                  value={content.about.heroStatementRest}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      about: { ...content.about, heroStatementRest: e.target.value },
                    })
                  }
                  className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs text-navy"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
              {content.about.metrics.map((m, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <input
                    type="text"
                    value={m.value}
                    onChange={(e) => {
                      const next = [...content.about.metrics];
                      next[idx] = { ...m, value: e.target.value };
                      setContent({ ...content, about: { ...content.about, metrics: next } });
                    }}
                    className="w-full h-9 px-2.5 rounded border border-slate-200 text-sm font-black bg-white"
                  />
                  <textarea
                    rows={2}
                    value={m.description}
                    onChange={(e) => {
                      const next = [...content.about.metrics];
                      next[idx] = { ...m, description: e.target.value };
                      setContent({ ...content, about: { ...content.about, metrics: next } });
                    }}
                    className="w-full p-2 rounded border border-slate-200 text-[11px] bg-white"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Our Expertise */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
            <h3 className="font-heading font-black text-base text-navy pb-2 border-b border-slate-100">
              Our Expertise Section
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                value={content.about.expertiseTitle}
                onChange={(e) =>
                  setContent({ ...content, about: { ...content.about, expertiseTitle: e.target.value } })
                }
                placeholder="Section Title"
                className="h-10 px-3 rounded-lg border border-slate-200 text-xs font-bold text-navy"
              />
              <input
                type="text"
                value={content.about.expertiseSubtitle}
                onChange={(e) =>
                  setContent({
                    ...content,
                    about: { ...content.about, expertiseSubtitle: e.target.value },
                  })
                }
                placeholder="Section Subtitle"
                className="h-10 px-3 rounded-lg border border-slate-200 text-xs text-navy"
              />
            </div>

            <div className="space-y-3">
              {content.about.expertiseItems.map((item, idx) => (
                <div key={item.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2.5">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) => {
                        const next = [...content.about.expertiseItems];
                        next[idx] = { ...item, title: e.target.value };
                        setContent({
                          ...content,
                          about: { ...content.about, expertiseItems: next },
                        });
                      }}
                      className="h-9 px-2.5 rounded-lg border border-slate-200 text-xs font-bold bg-white"
                    />
                    <input
                      type="text"
                      value={item.tag}
                      onChange={(e) => {
                        const next = [...content.about.expertiseItems];
                        next[idx] = { ...item, tag: e.target.value };
                        setContent({
                          ...content,
                          about: { ...content.about, expertiseItems: next },
                        });
                      }}
                      className="h-9 px-2.5 rounded-lg border border-slate-200 text-xs bg-white"
                    />
                    <input
                      type="text"
                      value={item.href}
                      onChange={(e) => {
                        const next = [...content.about.expertiseItems];
                        next[idx] = { ...item, href: e.target.value };
                        setContent({
                          ...content,
                          about: { ...content.about, expertiseItems: next },
                        });
                      }}
                      className="h-9 px-2.5 rounded-lg border border-slate-200 text-xs font-mono bg-white"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      value={item.description}
                      onChange={(e) => {
                        const next = [...content.about.expertiseItems];
                        next[idx] = { ...item, description: e.target.value };
                        setContent({
                          ...content,
                          about: { ...content.about, expertiseItems: next },
                        });
                      }}
                      className="h-9 px-2.5 rounded-lg border border-slate-200 text-xs bg-white"
                    />
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={item.image}
                        onChange={(e) => {
                          const next = [...content.about.expertiseItems];
                          next[idx] = { ...item, image: e.target.value };
                          setContent({
                            ...content,
                            about: { ...content.about, expertiseItems: next },
                          });
                        }}
                        className="flex-1 h-9 px-2.5 rounded-lg border border-slate-200 text-xs bg-white"
                      />
                      <label className="px-3 h-9 rounded-lg bg-white border border-slate-300 text-xs font-bold inline-flex items-center gap-1 cursor-pointer">
                        <Upload className="w-3.5 h-3.5 text-[#0000FF]" />
                        <span>{uploadingKey === `exp-${idx}` ? '...' : 'Upload'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) =>
                            handleImageUpload(e.target.files?.[0], `exp-${idx}`, (url) => {
                              const next = [...content.about.expertiseItems];
                              next[idx] = { ...item, image: url };
                              setContent({
                                ...content,
                                about: { ...content.about, expertiseItems: next },
                              });
                            })
                          }
                        />
                      </label>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">Bottom CTA Headline</label>
                <input
                  type="text"
                  value={content.about.ctaHeadline}
                  onChange={(e) =>
                    setContent({ ...content, about: { ...content.about, ctaHeadline: e.target.value } })
                  }
                  className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs text-navy"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">Bottom CTA Subtitle</label>
                <input
                  type="text"
                  value={content.about.ctaSubtitle}
                  onChange={(e) =>
                    setContent({ ...content, about: { ...content.about, ctaSubtitle: e.target.value } })
                  }
                  className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs text-navy"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================ */}
      {/* TAB 4: HEADER & FOOTER CHROME                                    */}
      {/* ================================================================ */}
      {activeTab === 'chrome' && (
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
          <h3 className="font-heading font-black text-base text-navy pb-2 border-b border-slate-100">
            Global Header &amp; Footer Copy
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
                Primary CTA Button Label
              </label>
              <input
                type="text"
                value={content.chrome.navCtaText}
                onChange={(e) =>
                  setContent({ ...content, chrome: { ...content.chrome, navCtaText: e.target.value } })
                }
                className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs text-navy"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
                Marketplace Pill Label
              </label>
              <input
                type="text"
                value={content.chrome.navMarketplaceText}
                onChange={(e) =>
                  setContent({
                    ...content,
                    chrome: { ...content.chrome, navMarketplaceText: e.target.value },
                  })
                }
                className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs text-navy"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
                Footer Scrolling Marquee Text
              </label>
              <input
                type="text"
                value={content.chrome.footerMarqueeText}
                onChange={(e) =>
                  setContent({
                    ...content,
                    chrome: { ...content.chrome, footerMarqueeText: e.target.value },
                  })
                }
                className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs font-black text-navy"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
              Footer Brand Description
            </label>
            <textarea
              rows={2}
              value={content.chrome.footerDescription}
              onChange={(e) =>
                setContent({
                  ...content,
                  chrome: { ...content.chrome, footerDescription: e.target.value },
                })
              }
              className="w-full p-3 rounded-lg border border-slate-200 text-xs text-navy"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
                Response Note
              </label>
              <input
                type="text"
                value={content.chrome.footerResponseNote}
                onChange={(e) =>
                  setContent({
                    ...content,
                    chrome: { ...content.chrome, footerResponseNote: e.target.value },
                  })
                }
                className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs text-navy"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
                Standards List (One per line)
              </label>
              <textarea
                rows={3}
                value={content.chrome.footerStandards.join('\n')}
                onChange={(e) =>
                  setContent({
                    ...content,
                    chrome: {
                      ...content.chrome,
                      footerStandards: e.target.value.split('\n').filter((l) => l.trim()),
                    },
                  })
                }
                className="w-full p-2.5 rounded-lg border border-slate-200 text-xs font-mono text-navy"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
