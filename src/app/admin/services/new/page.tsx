import React from 'react';
import { ProductizedServiceForm } from '@/components/admin/ProductizedServiceForm';

export default function NewServicePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading font-black text-2xl sm:text-3xl text-navy">
          Add New Productized Service
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Create a new purchasable website package with pricing tiers, add-ons, and deliverables.
        </p>
      </div>

      <ProductizedServiceForm />
    </div>
  );
}
