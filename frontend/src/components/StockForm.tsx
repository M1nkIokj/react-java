'use client';

import { useState, useEffect, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { stockApi, categoryApi, supplierApi, zoneApi } from '@/lib/api';
import { Stock, StockRequest, Category, Supplier, Zone } from '@/types';

interface Props {
  initial?: Stock;
}

const emptyForm: StockRequest = {
  name: '',
  sku: '',
  quantity: 0,
  category: '',
  location: '',
  supplierId: undefined,
  price: undefined,
  unitCost: undefined,
  minStock: 0,
  maxStock: undefined,
};

export default function StockForm({ initial }: Props) {
  const router = useRouter();
  const [form, setForm] = useState<StockRequest>(
    initial
      ? {
          name: initial.name,
          sku: initial.sku,
          quantity: initial.quantity,
          category: initial.category ?? '',
          location: initial.location ?? '',
          supplierId: initial.supplierId ?? undefined,
          price: initial.price ?? undefined,
          unitCost: initial.unitCost ?? undefined,
          minStock: initial.minStock,
          maxStock: initial.maxStock ?? undefined,
        }
      : emptyForm
  );
  const [categories, setCategories] = useState<Category[]>([]);
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [zones, setZones] = useState<Zone[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    categoryApi.getAll().then(({ data }) => setCategories(data)).catch(() => {});
    supplierApi.getAll().then(({ data }) => setSuppliers(data)).catch(() => {});
    zoneApi.getAll().then(({ data }) => setZones(data)).catch(() => {});
  }, []);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value, type } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'number' ? (value === '' ? undefined : Number(value)) : value,
    }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);

    const payload: StockRequest = {
      ...form,
      category: form.category || undefined,
      location: form.location || undefined,
      supplierId: form.supplierId || undefined,
    };

    try {
      if (initial) {
        await stockApi.update(initial.id, payload);
      } else {
        await stockApi.create(payload);
      }
      toast.success(initial ? 'Stock updated.' : 'Stock created.');
      router.push('/stocks');
    } catch (err: unknown) {
      const e = err as {
        response?: { data?: { message?: string; errors?: Record<string, string> } };
      };
      const errs = e.response?.data?.errors;
      toast.error(errs ? Object.values(errs).join(', ') : e.response?.data?.message || 'Failed to save');
      setLoading(false);
    }
  }

  const textFields: Array<{
    name: keyof StockRequest;
    label: string;
    type: string;
    required?: boolean;
    min?: number;
    step?: string;
  }> = [
    { name: 'name', label: 'Product Name', type: 'text', required: true },
    { name: 'sku', label: 'SKU', type: 'text', required: true },
    { name: 'quantity', label: 'Quantity', type: 'number', required: true, min: 0 },
    { name: 'price', label: 'Selling Price ($)', type: 'number', step: '0.01', min: 0 },
    { name: 'unitCost', label: 'Unit Cost ($)', type: 'number', step: '0.01', min: 0 },
    { name: 'minStock', label: 'Min Stock', type: 'number', min: 0 },
    { name: 'maxStock', label: 'Max Stock', type: 'number', min: 0 },
  ];

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl border border-gray-200 p-6 space-y-4 max-w-2xl"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {textFields.map((f) => (
          <div key={f.name}>
            <label className="block text-sm font-medium mb-1">
              {f.label}
              {f.required && <span className="text-red-500 ml-0.5">*</span>}
            </label>
            <input
              type={f.type}
              name={f.name}
              value={(form[f.name] as string | number | undefined) ?? ''}
              onChange={handleChange}
              required={f.required}
              min={f.min}
              step={f.step}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        ))}

        <div>
          <label htmlFor="category" className="block text-sm font-medium mb-1">Category</label>
          <select
            id="category"
            name="category"
            value={form.category ?? ''}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="">— None —</option>
            {categories.map((c) => (
              <option key={c.id} value={c.name}>{c.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="supplierId" className="block text-sm font-medium mb-1">Supplier</label>
          <select
            id="supplierId"
            name="supplierId"
            value={form.supplierId ?? ''}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="">— None —</option>
            {suppliers.map((s) => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="location" className="block text-sm font-medium mb-1">Location / Zone</label>
          <select
            id="location"
            name="location"
            value={form.location ?? ''}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="">— None —</option>
            {zones.map((z) => (
              <option key={z.id} value={z.name}>{z.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-semibold px-6 py-2 rounded-lg text-sm transition"
        >
          {loading ? 'Saving...' : initial ? 'Update Stock' : 'Create Stock'}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="bg-gray-100 hover:bg-gray-200 px-6 py-2 rounded-lg text-sm font-medium transition"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
