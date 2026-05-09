'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { zoneApi } from '@/lib/api';
import { Zone, ZoneRequest } from '@/types';

interface Props {
  initial?: Zone;
}

export default function ZoneForm({ initial }: Props) {
  const router = useRouter();
  const [form, setForm] = useState<ZoneRequest>({
    name: initial?.name ?? '',
    description: initial?.description ?? '',
  });
  const [loading, setLoading] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    const payload: ZoneRequest = { name: form.name, description: form.description || undefined };
    try {
      if (initial) {
        await zoneApi.update(initial.id, payload);
      } else {
        await zoneApi.create(payload);
      }
      toast.success(initial ? 'Zone updated.' : 'Zone created.');
      router.push('/zones');
    } catch (err: unknown) {
      const e = err as { response?: { data?: { message?: string } } };
      toast.error(e.response?.data?.message || 'Failed to save');
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-200 p-6 space-y-4 max-w-md">
      <div className="space-y-3">
        <div>
          <label className="block text-sm font-medium mb-1">Zone Name <span className="text-red-500">*</span></label>
          <input name="name" value={form.name} onChange={handleChange} required className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g. Zone A, Receiving Bay, Cold Storage" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Description</label>
          <textarea name="description" value={form.description ?? ''} onChange={handleChange} rows={2} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" />
        </div>
      </div>
      <div className="flex gap-3 pt-2">
        <button type="submit" disabled={loading} className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-semibold px-6 py-2 rounded-lg text-sm transition">
          {loading ? 'Saving...' : initial ? 'Update Zone' : 'Create Zone'}
        </button>
        <button type="button" onClick={() => router.back()} className="bg-gray-100 hover:bg-gray-200 px-6 py-2 rounded-lg text-sm font-medium transition">Cancel</button>
      </div>
    </form>
  );
}
