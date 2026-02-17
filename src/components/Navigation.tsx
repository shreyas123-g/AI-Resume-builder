'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function Navigation() {
  const pathname = usePathname();

  const isActive = (path: string) => {
    if (path === '/' && pathname === '/') return true;
    if (path !== '/' && pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <nav className="border-b border-slate-200 bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center">
        <div className="flex-1">
          <Link href="/" className="font-semibold text-lg text-slate-900">
            Resume Builder
          </Link>
        </div>

        <div className="flex items-center gap-8">
          <Link
            href="/"
            className={`text-sm font-medium transition-colors ${
              pathname === '/'
                ? 'text-slate-900'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Home
          </Link>

          <Link
            href="/builder"
            className={`text-sm font-medium transition-colors ${
              isActive('/builder')
                ? 'text-slate-900'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Builder
          </Link>

          <Link
            href="/preview"
            className={`text-sm font-medium transition-colors ${
              isActive('/preview')
                ? 'text-slate-900'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Preview
          </Link>

          <Link
            href="/proof"
            className={`text-sm font-medium transition-colors ${
              isActive('/proof')
                ? 'text-slate-900'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Proof
          </Link>
        </div>
      </div>
    </nav>
  );
}
