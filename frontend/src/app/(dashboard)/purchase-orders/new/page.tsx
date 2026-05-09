'use client';

import { useState, useEffect, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { purchaseOrderApi, supplierApi, stockApi } from '@/lib/api';
import { Supplier, Stock, PurchaseOrderItemRequest } from '@/types';

export default function NewPurchaseOrderPage() {
  const router = useRouter();
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [stocks, setStocks] = useState<Stock[]>([]);
  const [supplierId, setSupplierId] = useState('');
  const [notes, setNotes] = useState('');
  const [items, setItems] = useState<PurchaseOrderItemRequest[]>([{ stockId: '', quantity: 1 }]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    supplierApi.getAll().then(({ data }) => setSuppliers(data)).catch(() => {});
    stockApi.getAll().then(({ data }) => setStocks(data)).catch(() => {});
  }, []);

  function addItem() {
    setItems((prev) => [...prev, { stockId: '', quantity: 1 }]);
  }

  function removeItem(i: number) {
    setItems((prev) => prev.filter((_, idx) => idx !== i));
  }

  function updateItem(i: number, field: keyof PurchaseOrderItemRequest, value: string | number) {
    setItems((prev) => prev.map((item, idx) => idx === i ? { ...item, [field]: value } : item));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (items.some((it) => !it.stockId)) { toast.error('All items must have a stock selected'); return; }
    setLoading(true);
    try {
      await purchaseOrderApi.create({
        supplierId: supplierId || undefined,
        notes: notes || undefined,
        items: items.map((it) => ({
          stockId: it.stockId,
          quantity: Number(it.quantity),
          unitCost: it.unitCost ? Number(it.unitCost) : undefined,
        })),
      });
      toast.success('Purchase order created.');
      router.push('/purchase-orders');
    } catch (err: unknown) {
      const e = err as { response?: { data?: { message?: string } } };
      toast.error(e.response?.data?.message || 'Failed to create');
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <h1 className="text-2xl font-bold">New Purchase Order</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
          <h2 className="font-semibold text-gray-700">Order Details</h2>
          <div>
            <label className="block text-sm font-medium mb-1">Supplier</label>
            <select value={supplierId} onChange={(e) => setSupplierId(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
              <option value="">— None —</option>
              {suppliers.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Notes</label>
            <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-gray-700">Items</h2>
            <button type="button" onClick={addItem} className="text-blue-600 text-sm font-medium hover:underline">+ Add Item</button>
          </div>

          {items.map((item, i) => (
            <div key={i} className="grid grid-cols-12 gap-2 items-end">
              <div className="col-span-5">
                {i === 0 && <label className="block text-xs text-gray-500 mb-1">Stock <span className="text-red-500">*</span></label>}
                <select value={item.stockId} onChange={(e) => updateItem(i, 'stockId', e.target.value)} required className="w-full border border-gray-300 rounded-lg px-2 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                  <option value="">— Select —</option>
                  {stocks.map((s) => <option key={s.id} value={s.id}>{s.name} ({s.sku})</option>)}
                </select>
              </div>
              <div className="col-span-2">
                {i === 0 && <label className="block text-xs text-gray-500 mb-1">Qty <span className="text-red-500">*</span></label>}
                <input type="number" min={1} value={item.quantity} onChange={(e) => updateItem(i, 'quantity', Number(e.target.value))} required className="w-full border border-gray-300 rounded-lg px-2 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div className="col-span-3">
                {i === 0 && <label className="block text-xs text-gray-500 mb-1">Unit Cost ($)</label>}
                <input type="number" min={0} step="0.01" value={item.unitCost ?? ''} onChange={(e) => updateItem(i, 'unitCost', e.target.value === '' ? (undefined as unknown as number) : Number(e.target.value))} className="w-full border border-gray-300 rounded-lg px-2 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div className="col-span-2 flex justify-end">
                {items.length > 1 && (
                  <button type="button" onClick={() => removeItem(i)} className="text-red-400 hover:text-red-600 text-sm px-2">✕</button>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-3">
          <button type="submit" disabled={loading} className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-semibold px-6 py-2 rounded-lg text-sm transition">
            {loading ? 'Creating...' : 'Create Purchase Order'}
          </button>
          <button type="button" onClick={() => router.back()} className="bg-gray-100 hover:bg-gray-200 px-6 py-2 rounded-lg text-sm font-medium transition">Cancel</button>
        </div>
      </form>
    </div>
  );
}
