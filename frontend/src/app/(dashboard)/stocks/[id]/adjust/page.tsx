'use client';

import { useEffect, useState, FormEvent } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { stockApi } from '@/lib/api';
import { Stock } from '@/types';
import Link from 'next/link';

export default function AdjustStockPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [stock, setStock] = useState<Stock | null>(null);
  const [delta, setDelta] = useState<number>(0);
  const [reason, setReason] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    stockApi.getById(id).then(({ data }) => setStock(data)).catch(() => toast.error('Stock not found'));
  }, [id]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (delta === 0) { toast.error('Delta cannot be zero'); return; }
    setLoading(true);
    try {
      await stockApi.adjust(id, { delta, reason });
      toast.success('Stock adjusted.');
      router.push('/stocks');
    } catch (err: unknown) {
      const e = err as { response?: { data?: { message?: string } } };
      toast.error(e.response?.data?.message || 'Failed to adjust stock');
      setLoading(false);
    }
  }

  if (!stock) return <div className="text-center py-20 text-gray-400">Loading...</div>;

  const newQty = stock.quantity + delta;

  return (
    <div className="space-y-6 max-w-lg">
      <div>
        <Link href="/stocks" className="text-sm text-gray-500 hover:text-gray-700">← Back to Stocks</Link>
        <h1 className="text-2xl font-bold mt-1">Adjust Stock</h1>
        <p className="text-gray-500 text-sm mt-1">{stock.name} · <span className="font-mono">{stock.sku}</span></p>
      </div>

      <div className="bg-blue-50 rounded-xl p-4 flex gap-8">
        <div>
          <div className="text-xs text-gray-500 uppercase font-medium">Current Qty</div>
          <div className="text-2xl font-bold">{stock.quantity}</div>
        </div>
        <div className="text-gray-300 self-center text-xl">→</div>
        <div>
          <div className="text-xs text-gray-500 uppercase font-medium">After Adjustment</div>
          <div className={`text-2xl font-bold ${newQty < 0 ? 'text-red-600' : newQty <= stock.minStock ? 'text-orange-500' : 'text-green-600'}`}>
            {newQty}
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">
            Delta <span className="text-red-500">*</span>
            <span className="text-gray-400 font-normal ml-1">(positive = add, negative = remove)</span>
          </label>
          <input
            type="number"
            value={delta}
            onChange={(e) => setDelta(Number(e.target.value))}
            required
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            Reason <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            required
            placeholder="e.g. Cycle count correction, Damage, ..."
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {newQty < 0 && (
          <p className="text-red-600 text-sm">Adjustment would result in negative stock.</p>
        )}

        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            disabled={loading || newQty < 0}
            className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-semibold px-6 py-2 rounded-lg text-sm transition"
          >
            {loading ? 'Saving...' : 'Apply Adjustment'}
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
    </div>
  );
}
