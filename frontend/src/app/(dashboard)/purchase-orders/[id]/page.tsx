'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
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

export default function PurchaseOrderDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [order, setOrder] = useState<PurchaseOrder | null>(null);
  const [loading, setLoading] = useState(true);
  const [acting, setActing] = useState(false);

  useEffect(() => {
    purchaseOrderApi.getById(id).then(({ data }) => setOrder(data)).finally(() => setLoading(false));
  }, [id]);

  async function handleAction(action: 'send' | 'receive' | 'cancel') {
    if (action === 'receive' && !confirm('Mark as received? This will update stock quantities.')) return;
    if (action === 'cancel' && !confirm('Cancel this purchase order?')) return;
    setActing(true);
    try {
      const fn = purchaseOrderApi[action];
      const { data } = await fn(id);
      setOrder(data);
      toast.success(`Order ${action === 'send' ? 'sent' : action === 'receive' ? 'received' : 'cancelled'}.`);
      if (action === 'receive') router.push('/stocks');
    } catch (err: unknown) {
      const e = err as { response?: { data?: { message?: string } } };
      toast.error(e.response?.data?.message || 'Action failed');
    } finally {
      setActing(false);
    }
  }

  if (loading) return <div className="text-center py-20 text-gray-400">Loading...</div>;
  if (!order) return <div className="text-center py-20 text-gray-400">Order not found.</div>;

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <Link href="/purchase-orders" className="text-sm text-gray-500 hover:text-gray-700">← Back to Purchase Orders</Link>
        <div className="flex items-center gap-3 mt-1">
          <h1 className="text-2xl font-bold">Purchase Order</h1>
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusStyles[order.status]}`}>{order.status}</span>
        </div>
        <p className="text-gray-500 text-sm mt-1">
          {order.supplierName ?? 'No supplier'} · {new Date(order.createdAt).toLocaleDateString()}
        </p>
      </div>

      {order.notes && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 text-sm text-yellow-800">{order.notes}</div>
      )}

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
            <tr>
              {['Product', 'SKU', 'Ordered', 'Received', 'Unit Cost', 'Total'].map((h) => (
                <th key={h} className="px-4 py-3 text-left font-medium whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {order.items.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">{item.stockName}</td>
                <td className="px-4 py-3 font-mono text-xs text-gray-500">{item.stockSku}</td>
                <td className="px-4 py-3">{item.orderedQuantity}</td>
                <td className="px-4 py-3">{item.receivedQuantity}</td>
                <td className="px-4 py-3 text-gray-600">{item.unitCost != null ? `$${Number(item.unitCost).toFixed(2)}` : '—'}</td>
                <td className="px-4 py-3 font-medium">{item.totalCost != null ? `$${Number(item.totalCost).toFixed(2)}` : '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {order.totalCost != null && (
          <div className="px-4 py-3 border-t flex justify-end font-semibold text-sm">
            Total: ${Number(order.totalCost).toFixed(2)}
          </div>
        )}
      </div>

      <div className="flex gap-3 flex-wrap">
        {order.status === 'DRAFT' && (
          <>
            <button onClick={() => handleAction('send')} disabled={acting} className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-semibold px-5 py-2 rounded-lg text-sm transition">
              {acting ? '...' : 'Mark as Sent'}
            </button>
            <Link href={`/purchase-orders/${id}/edit`} className="bg-gray-100 hover:bg-gray-200 px-5 py-2 rounded-lg text-sm font-medium transition">
              Edit
            </Link>
          </>
        )}
        {order.status === 'SENT' && (
          <button onClick={() => handleAction('receive')} disabled={acting} className="bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white font-semibold px-5 py-2 rounded-lg text-sm transition">
            {acting ? '...' : 'Mark as Received'}
          </button>
        )}
        {(order.status === 'DRAFT' || order.status === 'SENT') && (
          <button onClick={() => handleAction('cancel')} disabled={acting} className="bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 font-semibold px-5 py-2 rounded-lg text-sm transition">
            {acting ? '...' : 'Cancel Order'}
          </button>
        )}
      </div>
    </div>
  );
}
