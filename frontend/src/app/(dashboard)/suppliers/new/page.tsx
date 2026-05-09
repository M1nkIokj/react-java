'use client';

import SupplierForm from '@/components/SupplierForm';

export default function NewSupplierPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Add Supplier</h1>
      <SupplierForm />
    </div>
  );
}
