'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { tokenStorage } from '@/lib/auth';
import { authApi } from '@/lib/api';
import AuthGuard from '@/components/AuthGuard';

export default function DashboardLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const router = useRouter();
  const pathname = usePathname();
  const [username, setUsername] = useState('');

  useEffect(() => {
    const user = tokenStorage.getUser();
    if (user) setUsername(user.username);
  }, []);

  async function handleLogout() {
    try {
      await authApi.logout();
    } catch {}
    tokenStorage.clearTokens();
    router.push('/');
    router.refresh();
  }

  const navLinks = [
    { href: '/dashboard', label: 'Dashboard' },
    { href: '/stocks', label: 'Stocks' },
    { href: '/suppliers', label: 'Suppliers' },
    { href: '/purchase-orders', label: 'Purchase Orders' },
    { href: '/zones', label: 'Zones' },
    { href: '/categories', label: 'Categories' },
    { href: '/scanner', label: 'Scanner' },
    { href: '/reports', label: 'Reports' },
  ];

  return (
    <AuthGuard>
    <div className="min-h-screen flex flex-col">
      <nav className="bg-white border-b shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center gap-1 overflow-x-auto">
              <span className="font-bold text-blue-700 text-lg tracking-tight mr-4 shrink-0">WMS</span>
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition px-3 py-1 rounded whitespace-nowrap ${
                    pathname === link.href || (link.href !== '/dashboard' && pathname.startsWith(link.href))
                      ? 'text-blue-600 bg-blue-50'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="flex items-center gap-4 shrink-0 ml-4">
              {username && (
                <span className="text-sm text-gray-500 hidden sm:block">Hi, {username}</span>
              )}
              <button
                onClick={handleLogout}
                className="text-sm text-red-600 hover:text-red-800 font-medium"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
    </AuthGuard>
  );
}
