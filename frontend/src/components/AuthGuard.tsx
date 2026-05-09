'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { tokenStorage } from '@/lib/auth';

interface Props {
  children: React.ReactNode;
}

export default function AuthGuard({ children }: Props) {
  const router = useRouter();
  const [status, setStatus] = useState<'checking' | 'authenticated' | 'rejected'>('checking');

  useEffect(() => {
    async function checkAuth() {
      const accessToken = tokenStorage.getAccessToken();

      if (accessToken) {
        setStatus('authenticated');
        return;
      }

      // Access token gone — try refresh before giving up
      const refreshToken = tokenStorage.getRefreshToken();
      if (!refreshToken) {
        tokenStorage.clearTokens();
        router.replace('/');
        setStatus('rejected');
        return;
      }

      try {
        const { data } = await axios.post('/api/auth/refresh', { refreshToken });
        tokenStorage.setTokens(data.accessToken, data.refreshToken);
        tokenStorage.setUser({ username: data.username, email: data.email, role: data.role });
        setStatus('authenticated');
      } catch {
        tokenStorage.clearTokens();
        router.replace('/');
        setStatus('rejected');
      }
    }

    checkAuth();
  }, [router]);

  if (status === 'checking') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-gray-400">Verifying session...</p>
        </div>
      </div>
    );
  }

  if (status === 'rejected') {
    return null;
  }

  return <>{children}</>;
}
