'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { zoneApi } from '@/lib/api';
import { Zone } from '@/types';
import ZoneForm from '@/components/ZoneForm';

export default function EditZonePage() {
  const { id } = useParams<{ id: string }>();
  const [zone, setZone] = useState<Zone | null>(null);

  useEffect(() => {
    zoneApi.getById(id).then(({ data }) => setZone(data));
  }, [id]);

  if (!zone) return <div className="text-center py-20 text-gray-400">Loading...</div>;

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Edit Zone</h1>
      <ZoneForm initial={zone} />
    </div>
  );
}
