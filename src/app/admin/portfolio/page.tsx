'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Project, PlatformType } from '@/lib/types';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import {
  PlusCircle,
  Search,
  Edit,
  Trash2,
  ExternalLink,
  Sparkles,
  AlertTriangle,
  Eye,
  CheckCircle,
} from 'lucide-react';

export default function AdminPortfolioPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterPlatform, setFilterPlatform] = useState<string>('All');
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [search, setSearch] = useState<string>('');
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/portfolio?status=all&admin=true');
      const data = await res.json();
      if (data.projects) {
        setProjects(data.projects);
      }
    } catch (err) {
      console.error('Failed to fetch projects:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleToggleStatus = async (project: Project) => {
    const newStatus = project.status === 'published' ? 'draft' : 'published';
    try {
      const res = await fetch(`/api/portfolio/${project._id || project.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        setProjects((prev) =>
          prev.map((p) =>
            (p._id === project._id || p.id === project.id) ? { ...p, status: newStatus } : p
          )
        );
      }
    } catch (err) {
      console.error('Error toggling status:', err);
    }
  };

  const handleToggleFeatured = async (project: Project) => {
    const newFeatured = !project.isFeatured;
    try {
      const res = await fetch(`/api/portfolio/${project._id || project.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isFeatured: newFeatured }),
      });
      if (res.ok) {
        setProjects((prev) =>
          prev.map((p) =>
            (p._id === project._id || p.id === project.id) ? { ...p, isFeatured: newFeatured } : p
          )
        );
      }
    } catch (err) {
      console.error('Error toggling featured:', err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to permanently delete this project?')) return;
    try {
      const res = await fetch(`/api/portfolio/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setProjects((prev) => prev.filter((p) => p._id !== id && p.id !== id));
      }
    } catch (err) {
      console.error('Failed to delete project:', err);
    }
  };

  const filtered = projects.filter((p) => {
    if (filterPlatform !== 'All' && p.platform !== filterPlatform) return false;
    if (filterStatus !== 'All' && p.status !== filterStatus) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        p.title.toLowerCase().includes(q) ||
        p.industry.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-black text-2xl sm:text-3xl text-navy">
            Portfolio CMS Management
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Create, edit, replace, and curate project case studies across Custom, Wix, and Squarespace.
          </p>
        </div>

        <Button href="/admin/portfolio/new" variant="primary" size="md">
          <PlusCircle className="w-4 h-4 mr-2" />
          <span>Add New Project</span>
        </Button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-10 pl-9 pr-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-royal/30 focus:border-royal text-navy"
          />
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3 w-full md:w-auto">
          <select
            value={filterPlatform}
            onChange={(e) => setFilterPlatform(e.target.value)}
            className="h-10 px-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-royal/30 text-navy bg-white"
          >
            <option value="All">All Platforms</option>
            <option value="Custom">Custom Code</option>
            <option value="Wix">Wix Studio</option>
            <option value="Squarespace">Squarespace</option>
          </select>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="h-10 px-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-royal/30 text-navy bg-white"
          >
            <option value="All">All Statuses</option>
            <option value="published">Published</option>
            <option value="draft">Drafts Only</option>
          </select>
        </div>

      </div>

      {/* Projects Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase tracking-wider font-bold">
                <th className="py-3.5 px-4">Project</th>
                <th className="py-3.5 px-4">Platform</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Status & Concepts</th>
                <th className="py-3.5 px-4">Featured</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-400">
                    Loading projects...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-400">
                    No projects found matching the criteria.
                  </td>
                </tr>
              ) : (
                filtered.map((project) => (
                  <tr key={project._id || project.id} className="hover:bg-slate-50/60 transition-colors">
                    
                    {/* Thumbnail & Title */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-9 rounded-lg overflow-hidden relative bg-slate-100 shrink-0 border border-slate-200">
                          <Image
                            src={project.coverImage}
                            alt={project.title}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <span className="font-bold text-sm text-navy block">{project.title}</span>
                          <span className="text-[11px] text-slate-400 font-mono">/{project.slug}</span>
                        </div>
                      </div>
                    </td>

                    {/* Platform */}
                    <td className="py-3.5 px-4">
                      <Badge platform={project.platform} size="sm" />
                    </td>

                    {/* Category */}
                    <td className="py-3.5 px-4 font-medium text-slate-600">
                      {project.category}
                    </td>

                    {/* Status & Placeholder */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleToggleStatus(project)}
                          className={`px-2.5 py-1 rounded-full font-bold cursor-pointer transition-colors ${
                            project.status === 'published'
                              ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                              : 'bg-amber-100 text-amber-800 hover:bg-amber-200'
                          }`}
                        >
                          {project.status === 'published' ? 'Published' : 'Draft'}
                        </button>
                        {project.isPlaceholder && (
                          <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-mono border border-slate-200" title="Clearly identified placeholder showcase entry">
                            Placeholder
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Featured Toggle */}
                    <td className="py-3.5 px-4">
                      <button
                        onClick={() => handleToggleFeatured(project)}
                        className={`text-xs font-bold px-2 py-0.5 rounded transition-colors ${
                          project.isFeatured
                            ? 'text-royal bg-blue-50 border border-blue-200'
                            : 'text-slate-400 hover:text-slate-600'
                        }`}
                      >
                        {project.isFeatured ? '★ Featured' : '☆ Standard'}
                      </button>
                    </td>

                    {/* Actions */}
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/portfolio/${project.slug}`}
                          target="_blank"
                          className="p-1.5 rounded-lg text-slate-400 hover:text-navy hover:bg-slate-100"
                          title="View Live Case Study"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                        <Link
                          href={`/admin/portfolio/${project._id || project.id}/edit`}
                          className="p-1.5 rounded-lg text-royal hover:bg-blue-50"
                          title="Edit Project"
                        >
                          <Edit className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => handleDelete(project._id || project.id || '')}
                          className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50"
                          title="Delete Project"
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
