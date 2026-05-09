'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { purchaseOrderApi } from '@/lib/api';
import { PurchaseOrder } from '@/types';
import { toast } from 'sonner';

const statusStyles: Record<PurchaseOrder['status'], string> = {
  DRAFT: 'bg-gray-100 text-gray-600',
  SENT: 'bg-blue-100 text-blue-700',
  RECEIVED: 'bg-green-100 text-green-700',
  CANCELLED: 'bg-red-100 text-red-600',
};

export default function PurchaseOrdersPage() {
  const [orders, setOrders] = useState<PurchaseOrder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    purchaseOrderApi.getAll().then(({ data }) => setOrders(data)).finally(() => setLoading(false));
  }, []);

  async function handleDelete(id: string) {
    if (!confirm('Delete this draft purchase order?')) return;
    try {
      await purchaseOrderApi.delete(id);
      setOrders((prev) => prev.filter((o) => o.id !== id));
      toast.success('Purchase order deleted.');
    } catch {
      toast.error('Failed to delete. Only DRAFT orders can be deleted.');
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Purchase Orders</h1>
        <Link href="/purchase-orders/new" className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition">
          + New PO
        </Link>
      </div>

      {loading ? (
        <div className="text-center py-20 text-gray-400">Loading...</div>
      ) : orders.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          No purchase orders yet.{' '}
          <Link href="/purchase-orders/new" className="text-blue-600 hover:underline">Create one</Link>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
              <tr>
                {['Date', 'Supplier', 'Items', 'Total Cost', 'Status', ''].map((h) => (
                  <th key={h} className="px-4 py-3 text-left font-medium whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {orders.map((o) => (
                <tr key={o.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-gray-500 whitespace-nowrap">{new Date(o.createdAt).toLocaleDateString()}</td>
                  <td className="px-4 py-3 font-medium">{o.supplierName ?? '—'}</td>
                  <td className="px-4 py-3 text-gray-600">{o.items.length}</td>
                  <td className="px-4 py-3 text-gray-600">
                    {o.totalCost != null ? `$${Number(o.totalCost).toFixed(2)}` : '—'}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusStyles[o.status]}`}>
                      {o.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-3">
                      <Link href={`/purchase-orders/${o.id}`} className="text-blue-600 hover:underline text-xs font-medium">View</Link>
                      {o.status === 'DRAFT' && (
                        <button onClick={() => handleDelete(o.id)} className="text-red-500 hover:underline text-xs font-medium">Delete</button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="px-4 py-2 border-t text-xs text-gray-400">{orders.length} order{orders.length !== 1 ? 's' : ''}</div>
        </div>
      )}
    </div>
  );
}
