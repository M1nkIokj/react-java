'use client';

import { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import { stockApi } from '@/lib/api';
import { Stock } from '@/types';
import { toast } from 'sonner';

export default function StocksPage() {
  const [stocks, setStocks] = useState<Stock[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deleting, setDeleting] = useState<string | null>(null);

  const fetchStocks = useCallback(async (q?: string) => {
    setLoading(true);
    try {
      const { data } = await stockApi.getAll(q);
      setStocks(data);
    } catch {}
    finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStocks();
  }, [fetchStocks]);

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    fetchStocks(search || undefined);
  }

  async function handleDelete(id: string, name: string) {
    if (!confirm(`Delete "${name}"? This cannot be undone.`)) return;
    setDeleting(id);
    try {
      await stockApi.delete(id);
      setStocks((prev) => prev.filter((s) => s.id !== id));
      toast.success('Stock item deleted.');
    } catch {
      toast.error('Failed to delete stock item.');
    } finally {
      setDeleting(null);
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Stock Management</h1>
        <Link
          href="/stocks/new"
          className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition"
        >
          + Add Stock
        </Link>
      </div>

      <form onSubmit={handleSearch} className="flex gap-2">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name..."
          className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg text-sm font-medium"
        >
          Search
        </button>
        {search && (
          <button
            type="button"
            onClick={() => { setSearch(''); fetchStocks(); }}
            className="text-gray-400 hover:text-gray-600 px-2 text-sm"
          >
            Clear
          </button>
        )}
      </form>

      {loading ? (
        <div className="text-center py-20 text-gray-400">Loading...</div>
      ) : stocks.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          No stock items found.{' '}
          <Link href="/stocks/new" className="text-blue-600 hover:underline">Add one</Link>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
              <tr>
                {['Name', 'SKU', 'Category', 'Location', 'Supplier', 'Qty', 'Min', 'Price', 'Status', ''].map(
                  (h) => (
                    <th key={h} className="px-4 py-3 text-left font-medium whitespace-nowrap">{h}</th>
                  )
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {stocks.map((stock) => (
                <tr key={stock.id} className="hover:bg-gray-50 transition">
                  <td className="px-4 py-3 font-medium">{stock.name}</td>
                  <td className="px-4 py-3 text-gray-500 font-mono text-xs">{stock.sku}</td>
                  <td className="px-4 py-3 text-gray-600">{stock.category ?? '—'}</td>
                  <td className="px-4 py-3 text-gray-600">{stock.location ?? '—'}</td>
                  <td className="px-4 py-3 text-gray-600">{stock.supplierName ?? '—'}</td>
                  <td className="px-4 py-3 font-semibold">{stock.quantity}</td>
                  <td className="px-4 py-3 text-gray-500">{stock.minStock}</td>
                  <td className="px-4 py-3 text-gray-600">
                    {stock.price != null ? `$${Number(stock.price).toFixed(2)}` : '—'}
                  </td>
                  <td className="px-4 py-3">
                    {stock.lowStock ? (
                      <span className="bg-orange-100 text-orange-700 text-xs font-medium px-2 py-0.5 rounded-full">Low</span>
                    ) : (
                      <span className="bg-green-100 text-green-700 text-xs font-medium px-2 py-0.5 rounded-full">OK</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-3">
                      <Link href={`/stocks/${stock.id}/edit`} className="text-blue-600 hover:underline text-xs font-medium">Edit</Link>
                      <Link href={`/stocks/${stock.id}/adjust`} className="text-indigo-600 hover:underline text-xs font-medium">Adjust</Link>
                      <Link href={`/stocks/${stock.id}/movements`} className="text-gray-500 hover:underline text-xs font-medium">History</Link>
                      <button
                        onClick={() => handleDelete(stock.id, stock.name)}
                        disabled={deleting === stock.id}
                        className="text-red-500 hover:underline text-xs font-medium disabled:opacity-40"
                      >
                        {deleting === stock.id ? '...' : 'Delete'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="px-4 py-2 border-t text-xs text-gray-400">
            {stocks.length} item{stocks.length !== 1 ? 's' : ''}
          </div>
        </div>
      )}
    </div>
  );
}
