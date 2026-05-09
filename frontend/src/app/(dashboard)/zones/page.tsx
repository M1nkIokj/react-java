'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { zoneApi } from '@/lib/api';
import { Zone } from '@/types';
import { toast } from 'sonner';

export default function ZonesPage() {
  const [zones, setZones] = useState<Zone[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);

  useEffect(() => {
    zoneApi.getAll().then(({ data }) => setZones(data)).finally(() => setLoading(false));
  }, []);

  async function handleDelete(id: string, name: string) {
    if (!confirm(`Delete zone "${name}"?`)) return;
    setDeleting(id);
    try {
      await zoneApi.delete(id);
      setZones((prev) => prev.filter((z) => z.id !== id));
      toast.success('Zone deleted.');
    } catch {
      toast.error('Failed to delete zone.');
    } finally {
      setDeleting(null);
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Warehouse Zones</h1>
        <Link href="/zones/new" className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition">
          + Add Zone
        </Link>
      </div>

      {loading ? (
        <div className="text-center py-20 text-gray-400">Loading...</div>
      ) : zones.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          No zones yet.{' '}
          <Link href="/zones/new" className="text-blue-600 hover:underline">Add one</Link>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
              <tr>
                {['Name', 'Description', 'Created', ''].map((h) => (
                  <th key={h} className="px-4 py-3 text-left font-medium whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {zones.map((z) => (
                <tr key={z.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium">{z.name}</td>
                  <td className="px-4 py-3 text-gray-600">{z.description ?? '—'}</td>
                  <td className="px-4 py-3 text-gray-400 text-xs">{new Date(z.createdAt).toLocaleDateString()}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-3">
                      <Link href={`/zones/${z.id}/edit`} className="text-blue-600 hover:underline text-xs font-medium">Edit</Link>
                      <button
                        onClick={() => handleDelete(z.id, z.name)}
                        disabled={deleting === z.id}
                        className="text-red-500 hover:underline text-xs font-medium disabled:opacity-40"
                      >
                        {deleting === z.id ? '...' : 'Delete'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="px-4 py-2 border-t text-xs text-gray-400">{zones.length} zone{zones.length !== 1 ? 's' : ''}</div>
        </div>
      )}
    </div>
  );
}
