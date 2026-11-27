import React from 'react';
import { notFound } from 'next/navigation';
import { getCollection } from '@/lib/db';
import { ensureDbSeeded } from '@/lib/seed';
import { ProductizedService } from '@/lib/types';
import { ProductizedServiceForm } from '@/components/admin/ProductizedServiceForm';

export default async function EditServicePage({ params }: { params: { id: string } }) {
  await ensureDbSeeded();
  const id = params.id;
  const servicesCol = await getCollection('services');

  let service = (await servicesCol.findOne({ _id: id })) as ProductizedService | null;
  if (!service) {
    service = (await servicesCol.findOne({ id: id })) as ProductizedService | null;
  }
  if (!service) {
    service = (await servicesCol.findOne({ slug: id })) as ProductizedService | null;
  }

  if (!service) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading font-black text-2xl sm:text-3xl text-navy">
          Edit Service: {service.name}
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Modify pricing packages, deliverables, add-ons, and publication status.
        </p>
      </div>

      <ProductizedServiceForm initialData={service} isEditing />
    </div>
  );
}
