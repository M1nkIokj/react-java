'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { supplierApi } from '@/lib/api';
import { Supplier } from '@/types';
import SupplierForm from '@/components/SupplierForm';

export default function EditSupplierPage() {
  const { id } = useParams<{ id: string }>();
  const [supplier, setSupplier] = useState<Supplier | null>(null);

  useEffect(() => {
    supplierApi.getById(id).then(({ data }) => setSupplier(data));
  }, [id]);

  if (!supplier) return <div className="text-center py-20 text-gray-400">Loading...</div>;

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Edit Supplier</h1>
      <SupplierForm initial={supplier} />
    </div>
  );
}
