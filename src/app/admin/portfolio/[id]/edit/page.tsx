import React from 'react';
import { notFound } from 'next/navigation';
import { getCollection } from '@/lib/db';
import { ensureDbSeeded } from '@/lib/seed';
import { Project } from '@/lib/types';
import { ProjectForm } from '@/components/admin/ProjectForm';

export default async function EditProjectPage({ params }: { params: { id: string } }) {
  await ensureDbSeeded();
  const col = await getCollection('projects');
  
  let project = (await col.findOne({ _id: params.id })) as Project | null;
  if (!project) {
    project = (await col.findOne({ id: params.id })) as Project | null;
  }
  if (!project) {
    project = (await col.findOne({ slug: params.id })) as Project | null;
  }

  if (!project) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading font-black text-2xl sm:text-3xl text-navy">
          Edit Project: {project.title}
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Modify project specifications, platform settings, images, and publishing status.
        </p>
      </div>

      <ProjectForm initialData={project} isEditing />
    </div>
  );
}
