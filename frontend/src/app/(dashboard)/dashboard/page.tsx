'use client';

import { useEffect, useState } from 'react';
import { stockApi } from '@/lib/api';
import { Stock } from '@/types';
import Link from 'next/link';

export default function DashboardPage() {
  const [stocks, setStocks] = useState<Stock[]>([]);
  const [lowStock, setLowStock] = useState<Stock[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [stocksRes, lowStockRes] = await Promise.all([
          stockApi.getAll(),
          stockApi.getLowStock(),
        ]);
        setStocks(stocksRes.data);
        setLowStock(lowStockRes.data);
      } catch {}
      finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const totalValue = stocks.reduce((sum, s) => sum + s.quantity * (s.price ?? 0), 0);
  const totalUnits = stocks.reduce((sum, s) => sum + s.quantity, 0);

  const stats = [
    { title: 'Total SKUs', value: stocks.length, color: 'bg-blue-50 text-blue-700' },
    { title: 'Total Units', value: totalUnits.toLocaleString(), color: 'bg-green-50 text-green-700' },
    {
      title: 'Low Stock Alerts',
      value: lowStock.length,
      subtitle: 'Need attention',
      color: 'bg-orange-50 text-orange-700',
    },
    {
      title: 'Total Value',
      value: `$${totalValue.toLocaleString('en', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      color: 'bg-purple-50 text-purple-700',
    },
  ];

  if (loading) {
    return <div className="text-center py-20 text-gray-400">Loading...</div>;
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.title} className={`rounded-xl p-5 ${stat.color}`}>
            <p className="text-sm font-medium opacity-80">{stat.title}</p>
            <p className="text-2xl font-bold mt-1">{stat.value}</p>
            {stat.subtitle && <p className="text-xs opacity-70 mt-0.5">{stat.subtitle}</p>}
          </div>
        ))}
      </div>

      {lowStock.length > 0 && (
        <div className="bg-orange-50 border border-orange-200 rounded-xl p-5">
          <h2 className="font-semibold text-orange-800 mb-3">Low Stock Items</h2>
          <div className="space-y-2">
            {lowStock.slice(0, 5).map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between bg-white rounded-lg px-4 py-2 shadow-sm"
              >
                <div>
                  <span className="font-medium text-sm">{item.name}</span>
                  <span className="text-xs text-gray-500 ml-2 font-mono">SKU: {item.sku}</span>
                </div>
                <span className="text-sm font-bold text-orange-600">
                  {item.quantity} / {item.minStock} min
                </span>
              </div>
            ))}
          </div>
          {lowStock.length > 5 && (
            <Link href="/stocks" className="text-sm text-orange-700 mt-2 block hover:underline">
              View all {lowStock.length} low stock items
            </Link>
          )}
        </div>
      )}

      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold">Recent Stocks</h2>
          <Link href="/stocks" className="text-sm text-blue-600 hover:underline">
            View all
          </Link>
        </div>
        {stocks.length === 0 ? (
          <p className="text-gray-400 text-sm">No stocks yet.</p>
        ) : (
          <div className="space-y-2">
            {stocks.slice(0, 6).map((stock) => (
              <div key={stock.id} className="flex items-center justify-between py-1">
                <div>
                  <span className="text-sm font-medium">{stock.name}</span>
                  <span className="text-xs text-gray-400 ml-2">{stock.sku}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold">{stock.quantity} units</span>
                  {stock.lowStock && (
                    <span className="bg-orange-100 text-orange-700 text-xs px-2 py-0.5 rounded-full">
                      Low
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
