'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { supplierApi } from '@/lib/api';
import { Supplier } from '@/types';
import { toast } from 'sonner';

export default function SuppliersPage() {
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);

  useEffect(() => {
    supplierApi.getAll().then(({ data }) => setSuppliers(data)).finally(() => setLoading(false));
  }, []);

  async function handleDelete(id: string, name: string) {
    if (!confirm(`Delete supplier "${name}"?`)) return;
    setDeleting(id);
    try {
      await supplierApi.delete(id);
      setSuppliers((prev) => prev.filter((s) => s.id !== id));
      toast.success('Supplier deleted.');
    } catch {
      toast.error('Failed to delete supplier.');
    } finally {
      setDeleting(null);
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Suppliers</h1>
        <Link
          href="/suppliers/new"
          className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition"
        >
          + Add Supplier
        </Link>
      </div>

      {loading ? (
        <div className="text-center py-20 text-gray-400">Loading...</div>
      ) : suppliers.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          No suppliers yet.{' '}
          <Link href="/suppliers/new" className="text-blue-600 hover:underline">Add one</Link>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
              <tr>
                {['Name', 'Contact', 'Phone', 'Email', 'Address', ''].map((h) => (
                  <th key={h} className="px-4 py-3 text-left font-medium whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {suppliers.map((s) => (
                <tr key={s.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium">{s.name}</td>
                  <td className="px-4 py-3 text-gray-600">{s.contactName ?? '—'}</td>
                  <td className="px-4 py-3 text-gray-600">{s.phone ?? '—'}</td>
                  <td className="px-4 py-3 text-gray-600">{s.email ?? '—'}</td>
                  <td className="px-4 py-3 text-gray-600">{s.address ?? '—'}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-3">
                      <Link href={`/suppliers/${s.id}/edit`} className="text-blue-600 hover:underline text-xs font-medium">Edit</Link>
                      <button
                        onClick={() => handleDelete(s.id, s.name)}
                        disabled={deleting === s.id}
                        className="text-red-500 hover:underline text-xs font-medium disabled:opacity-40"
                      >
                        {deleting === s.id ? '...' : 'Delete'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="px-4 py-2 border-t text-xs text-gray-400">{suppliers.length} supplier{suppliers.length !== 1 ? 's' : ''}</div>
        </div>
      )}
    </div>
  );
}
