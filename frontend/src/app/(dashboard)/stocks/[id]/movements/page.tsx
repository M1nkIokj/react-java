'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { stockApi, movementApi } from '@/lib/api';
import { Stock, StockMovement } from '@/types';

function typeLabel(type: StockMovement['movementType']) {
  if (type === 'IN') return <span className="bg-green-100 text-green-700 text-xs font-medium px-2 py-0.5 rounded-full">IN</span>;
  if (type === 'OUT') return <span className="bg-red-100 text-red-700 text-xs font-medium px-2 py-0.5 rounded-full">OUT</span>;
  return <span className="bg-blue-100 text-blue-700 text-xs font-medium px-2 py-0.5 rounded-full">ADJ</span>;
}

export default function MovementsPage() {
  const { id } = useParams<{ id: string }>();
  const [stock, setStock] = useState<Stock | null>(null);
  const [movements, setMovements] = useState<StockMovement[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([stockApi.getById(id), movementApi.getByStock(id)])
      .then(([s, m]) => { setStock(s.data); setMovements(m.data); })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="text-center py-20 text-gray-400">Loading...</div>;

  return (
    <div className="space-y-4">
      <div>
        <Link href="/stocks" className="text-sm text-gray-500 hover:text-gray-700">← Back to Stocks</Link>
        <h1 className="text-2xl font-bold mt-1">Stock Movement History</h1>
        {stock && <p className="text-gray-500 text-sm mt-1">{stock.name} · <span className="font-mono">{stock.sku}</span> · Current qty: <strong>{stock.quantity}</strong></p>}
      </div>

      {movements.length === 0 ? (
        <div className="text-center py-20 text-gray-400">No movements recorded yet.</div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
              <tr>
                {['Date', 'Type', 'Qty', 'Reason', 'Reference', 'By'].map((h) => (
                  <th key={h} className="px-4 py-3 text-left font-medium whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {movements.map((m) => (
                <tr key={m.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-gray-500 whitespace-nowrap">{new Date(m.createdAt).toLocaleString()}</td>
                  <td className="px-4 py-3">{typeLabel(m.movementType)}</td>
                  <td className="px-4 py-3 font-semibold">{m.quantity}</td>
                  <td className="px-4 py-3 text-gray-600">{m.reason ?? '—'}</td>
                  <td className="px-4 py-3 text-gray-500 font-mono text-xs">{m.reference ?? '—'}</td>
                  <td className="px-4 py-3 text-gray-500">{m.createdBy ?? '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="px-4 py-2 border-t text-xs text-gray-400">{movements.length} record{movements.length !== 1 ? 's' : ''}</div>
        </div>
      )}
    </div>
  );
}
