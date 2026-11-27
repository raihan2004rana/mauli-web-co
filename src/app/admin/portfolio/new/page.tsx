import React from 'react';
import { ProjectForm } from '@/components/admin/ProjectForm';

export default function NewProjectPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading font-black text-2xl sm:text-3xl text-navy">
          Add New Portfolio Project
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Create a new client case study or showcase concept on Custom Code, Wix Studio, or Squarespace.
        </p>
      </div>

      <ProjectForm />
    </div>
  );
}
