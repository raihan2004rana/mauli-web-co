'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Project, PlatformType, WebsiteCategory } from '@/lib/types';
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
  HelpCircle,
} from 'lucide-react';

interface ProjectFormProps {
  initialData?: Project;
  isEditing?: boolean;
}

export const ProjectForm: React.FC<ProjectFormProps> = ({ initialData, isEditing = false }) => {
  const router = useRouter();

  const [title, setTitle] = useState(initialData?.title || '');
  const [slug, setSlug] = useState(initialData?.slug || '');
  const [shortDescription, setShortDescription] = useState(initialData?.shortDescription || '');
  const [fullCaseStudy, setFullCaseStudy] = useState(initialData?.fullCaseStudy || '');
  const [industry, setIndustry] = useState(initialData?.industry || '');
  const [category, setCategory] = useState<WebsiteCategory>(initialData?.category || 'Business');
  const [platform, setPlatform] = useState<PlatformType>(initialData?.platform || 'Custom');
  const [coverImage, setCoverImage] = useState(
    initialData?.coverImage ||
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80'
  );
  const [galleryImages, setGalleryImages] = useState<string[]>(initialData?.galleryImages || []);
  const [newGalleryUrl, setNewGalleryUrl] = useState('');
  const [liveUrl, setLiveUrl] = useState(initialData?.liveUrl || '');
  const [projectDuration, setProjectDuration] = useState(initialData?.projectDuration || '3 Weeks');
  const [displayOrder, setDisplayOrder] = useState<number>(initialData?.displayOrder || 1);
  const [isFeatured, setIsFeatured] = useState<boolean>(initialData?.isFeatured || false);
  const [status, setStatus] = useState<'draft' | 'published'>(initialData?.status || 'draft');
  const [isPlaceholder, setIsPlaceholder] = useState<boolean>(initialData?.isPlaceholder ?? true);
  const [seoTitle, setSeoTitle] = useState(initialData?.seoTitle || '');
  const [seoDescription, setSeoDescription] = useState(initialData?.seoDescription || '');

  // Dynamic tags
  const [technologies, setTechnologies] = useState<string[]>(
    initialData?.technologies || ['Next.js', 'TypeScript', 'Tailwind CSS']
  );
  const [newTech, setNewTech] = useState('');

  const [keyFeatures, setKeyFeatures] = useState<string[]>(
    initialData?.keyFeatures || ['Responsive Layout', 'SEO Calibration']
  );
  const [newFeature, setNewFeature] = useState('');

  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAutoSlug = () => {
    if (title) {
      setSlug(slugify(title));
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, isGallery = false) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append('file', file);

      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Upload failed');

      if (isGallery) {
        setGalleryImages((prev) => [...prev, data.url]);
      } else {
        setCoverImage(data.url);
      }
    } catch (err: any) {
      setError(err.message || 'Image upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleAddTech = () => {
    if (newTech.trim() && !technologies.includes(newTech.trim())) {
      setTechnologies([...technologies, newTech.trim()]);
      setNewTech('');
    }
  };

  const handleRemoveTech = (index: number) => {
    setTechnologies(technologies.filter((_, i) => i !== index));
  };

  const handleAddFeature = () => {
    if (newFeature.trim()) {
      setKeyFeatures([...keyFeatures, newFeature.trim()]);
      setNewFeature('');
    }
  };

  const handleRemoveFeature = (index: number) => {
    setKeyFeatures(keyFeatures.filter((_, i) => i !== index));
  };

  const handleAddGalleryUrl = () => {
    if (newGalleryUrl.trim() && !galleryImages.includes(newGalleryUrl.trim())) {
      setGalleryImages([...galleryImages, newGalleryUrl.trim()]);
      setNewGalleryUrl('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const payload = {
      title,
      slug: slug || slugify(title),
      shortDescription,
      fullCaseStudy,
      industry,
      category,
      platform,
      coverImage,
      galleryImages,
      liveUrl,
      technologies,
      keyFeatures,
      projectDuration,
      isFeatured,
      status,
      displayOrder: Number(displayOrder),
      isPlaceholder,
      seoTitle,
      seoDescription,
    };

    try {
      const endpoint = isEditing
        ? `/api/portfolio/${initialData?._id || initialData?.id}`
        : '/api/portfolio';
      const method = isEditing ? 'PUT' : 'POST';

      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to save project');
      }

      router.push('/admin/portfolio');
      router.refresh();
    } catch (err: any) {
      setError(err.message || 'An error occurred while saving.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-5xl mx-auto pb-12">
      
      {/* Top action bar */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => router.push('/admin/portfolio')}
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-navy transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Projects List</span>
        </button>

        <div className="flex items-center gap-3">
          <Button
            type="button"
            variant="outline"
            size="md"
            onClick={() => router.push('/admin/portfolio')}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            size="md"
            isLoading={saving}
          >
            <Save className="w-4 h-4 mr-2" />
            <span>{isEditing ? 'Save Changes' : 'Create Project'}</span>
          </Button>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {/* Main Form Body */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left column: Core details */}
        <div className="lg:col-span-8 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <h3 className="font-heading font-black text-xl text-navy pb-3 border-b border-slate-100">
            Project Overview & Case Study
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Project Title <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Maison Élora"
                className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-royal/30 text-navy"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                  URL Slug <span className="text-rose-500">*</span>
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
                placeholder="e.g. maison-elora"
                className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-royal/30 font-mono text-navy"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Development Platform <span className="text-rose-500">*</span>
              </label>
              <select
                value={platform}
                onChange={(e) => setPlatform(e.target.value as PlatformType)}
                className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-royal/30 text-navy bg-white font-medium"
              >
                <option value="Custom">Custom Code (Next.js)</option>
                <option value="Wix">Wix Studio</option>
                <option value="Squarespace">Squarespace</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Website Category <span className="text-rose-500">*</span>
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as WebsiteCategory)}
                className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-royal/30 text-navy bg-white font-medium"
              >
                <option value="E-commerce">E-commerce</option>
                <option value="Business">Business</option>
                <option value="Portfolio">Portfolio</option>
                <option value="Web Applications">Web Applications</option>
                <option value="Corporate">Corporate</option>
                <option value="Landing Page">Landing Page</option>
                <option value="Creative & Editorial">Creative & Editorial</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Industry <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                placeholder="e.g. Luxury Goods & Fashion"
                className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-royal/30 text-navy"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Short Description (Card Summary) <span className="text-rose-500">*</span>
            </label>
            <textarea
              rows={2}
              required
              value={shortDescription}
              onChange={(e) => setShortDescription(e.target.value)}
              placeholder="A concise 1-2 sentence overview shown in portfolio grids..."
              className="w-full p-3 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-royal/30 text-navy"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Full Case Study Narrative <span className="text-rose-500">*</span>
            </label>
            <textarea
              rows={6}
              required
              value={fullCaseStudy}
              onChange={(e) => setFullCaseStudy(e.target.value)}
              placeholder="Detail the client challenge, platform justification, architecture choices, and results..."
              className="w-full p-3 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-royal/30 text-navy"
            />
          </div>

          {/* Key Features List */}
          <div className="space-y-3 pt-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
              Key Features & Deliverables
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={newFeature}
                onChange={(e) => setNewFeature(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddFeature())}
                placeholder="e.g. VIP Member early access drop system"
                className="flex-1 h-10 px-3 rounded-lg border border-slate-200 text-sm text-navy"
              />
              <Button type="button" onClick={handleAddFeature} variant="outline" size="sm">
                Add
              </Button>
            </div>
            <div className="space-y-2">
              {keyFeatures.map((f, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-2.5 rounded-lg bg-lightBg border border-slate-200 text-xs text-navy"
                >
                  <span className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-royal" />
                    <span>{f}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => handleRemoveFeature(i)}
                    className="text-slate-400 hover:text-rose-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Technologies Chips */}
          <div className="space-y-3 pt-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
              Technologies & Tools Used
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={newTech}
                onChange={(e) => setNewTech(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTech())}
                placeholder="e.g. Wix Studio, Velo, Next.js"
                className="flex-1 h-10 px-3 rounded-lg border border-slate-200 text-sm text-navy"
              />
              <Button type="button" onClick={handleAddTech} variant="outline" size="sm">
                Add Tag
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {technologies.map((t, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-blue-50 text-royal border border-blue-200 text-xs font-mono font-medium"
                >
                  <span>{t}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveTech(i)}
                    className="hover:text-rose-600"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right column: Media, Visibility & Metadata */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Status & Settings */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-5">
            <h4 className="font-heading font-black text-base text-navy pb-2 border-b border-slate-100">
              Publication Controls
            </h4>

            {/* Draft / Publish */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Publishing Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as 'draft' | 'published')}
                className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs font-bold text-navy bg-white"
              >
                <option value="draft">Draft (Private in CMS)</option>
                <option value="published">Published (Visible on Portfolio)</option>
              </select>
            </div>

            {/* Placeholder Indicator Flag */}
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isPlaceholder}
                  onChange={(e) => setIsPlaceholder(e.target.checked)}
                  className="rounded text-amber-600 focus:ring-amber-500 w-4 h-4"
                />
                <span className="text-xs font-bold text-amber-900">
                  Concept Showcase / Placeholder
                </span>
              </label>
              <p className="text-[11px] text-amber-800 leading-tight">
                Keeps this entry clearly identified as a concept showcase, not verified client work.
              </p>
            </div>

            {/* Featured toggle */}
            <label className="flex items-center gap-2 cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={isFeatured}
                onChange={(e) => setIsFeatured(e.target.checked)}
                className="rounded text-royal focus:ring-royal w-4 h-4"
              />
              <span className="text-xs font-semibold text-slate-700">
                Pin to Homepage Featured Showcase
              </span>
            </label>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Project Duration
                </label>
                <input
                  type="text"
                  value={projectDuration}
                  onChange={(e) => setProjectDuration(e.target.value)}
                  placeholder="3 Weeks"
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

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Live URL (Optional)
              </label>
              <input
                type="url"
                value={liveUrl}
                onChange={(e) => setLiveUrl(e.target.value)}
                placeholder="https://..."
                className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs text-navy"
              />
            </div>
          </div>

          {/* Cover Image Manager */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
            <h4 className="font-heading font-black text-base text-navy pb-2 border-b border-slate-100">
              Cover Image
            </h4>

            {coverImage && (
              <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                <Image
                  src={coverImage}
                  alt="Cover Preview"
                  fill
                  className="object-cover"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Image URL
              </label>
              <input
                type="text"
                value={coverImage}
                onChange={(e) => setCoverImage(e.target.value)}
                className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs text-navy font-mono"
              />
            </div>

            <div className="pt-2">
              <label className="inline-flex items-center justify-center w-full h-10 px-4 rounded-lg bg-lightBg border border-slate-200 hover:bg-slate-100 text-xs font-bold text-navy cursor-pointer transition-colors">
                <Upload className="w-4 h-4 mr-2 text-royal" />
                <span>{uploading ? 'Uploading...' : 'Upload New Cover Image'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileUpload(e, false)}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {/* Gallery Images */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
            <h4 className="font-heading font-black text-base text-navy pb-2 border-b border-slate-100">
              Gallery Images ({galleryImages.length})
            </h4>

            <div className="grid grid-cols-3 gap-2">
              {galleryImages.map((img, i) => (
                <div key={i} className="relative aspect-video rounded-lg overflow-hidden border border-slate-200 group">
                  <Image src={img} alt={`Gallery ${i}`} fill className="object-cover" />
                  <button
                    type="button"
                    onClick={() => setGalleryImages(galleryImages.filter((_, idx) => idx !== i))}
                    className="absolute top-1 right-1 bg-black/70 text-white rounded p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Paste image URL..."
                value={newGalleryUrl}
                onChange={(e) => setNewGalleryUrl(e.target.value)}
                className="flex-1 h-9 px-3 rounded-lg border border-slate-200 text-xs text-navy"
              />
              <Button type="button" onClick={handleAddGalleryUrl} variant="outline" size="sm">
                Add
              </Button>
            </div>

            <label className="inline-flex items-center justify-center w-full h-9 px-3 rounded-lg bg-lightBg border border-slate-200 hover:bg-slate-100 text-xs font-bold text-navy cursor-pointer transition-colors">
              <Upload className="w-3.5 h-3.5 mr-1.5 text-royal" />
              <span>Upload Gallery Image</span>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleFileUpload(e, true)}
                className="hidden"
              />
            </label>
          </div>

        </div>

      </div>
    </form>
  );
};
