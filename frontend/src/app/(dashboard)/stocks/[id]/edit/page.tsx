'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { stockApi } from '@/lib/api';
import { Stock } from '@/types';
import StockForm from '@/components/StockForm';

export default function EditStockPage() {
  const { id } = useParams<{ id: string }>();
  const [stock, setStock] = useState<Stock | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    stockApi
      .getById(id)
      .then(({ data }) => setStock(data))
      .catch(() => setError('Stock item not found.'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="text-center py-20 text-gray-400">Loading...</div>;
  if (error) return <div className="text-center py-20 text-red-500">{error}</div>;

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Edit Stock</h1>
      {stock && <StockForm initial={stock} />}
    </div>
  );
}
