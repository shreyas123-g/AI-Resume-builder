'use client';

import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-white">
      <div className="max-w-2xl text-center px-6">
        <h1 className="text-5xl md:text-6xl font-light text-slate-900 mb-6 leading-tight">
          Build a Resume That Gets Read.
        </h1>

        <p className="text-lg text-slate-600 mb-12 font-light">
          Create a professional resume with our premium builder. Clean design. Premium typography. Your best self.
        </p>

        <Link
          href="/builder"
          className="inline-block px-8 py-4 bg-slate-900 text-white font-medium rounded-lg hover:bg-slate-800 transition-colors"
        >
          Start Building
        </Link>
      </div>
    </div>
  );
}
