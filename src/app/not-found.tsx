import Link from 'next/link';
import { ArrowLeft, Search } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="bg-surface py-20">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 text-center space-y-6">
        <p className="text-xs font-bold uppercase tracking-widest text-cyan">Error 404</p>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-navy tracking-tight">
          Page Not Found
        </h1>
        <p className="text-slate-600">
          The page you are looking for may have moved or does not exist. Explore our PVC ID card fusing machines, automatic card cutters, or request a quote below.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-royal px-5 py-3 text-sm font-bold text-white hover:bg-navy transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-navy hover:border-royal transition-colors"
          >
            <Search className="h-4 w-4" />
            <span>Browse All Machines</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
