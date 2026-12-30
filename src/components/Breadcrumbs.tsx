import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { JsonLd } from '@/components/JsonLd';
import { getBreadcrumbSchema } from '@/lib/seo';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <>
      <JsonLd data={getBreadcrumbSchema(items)} />
      <nav aria-label="Breadcrumb" className="bg-white border-b border-slate-200 py-3">
        <ol className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-500">
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <li key={item.path} className="inline-flex items-center gap-1.5">
                {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />}
                {isLast ? (
                  <span className="text-navy" aria-current="page">
                    {item.name}
                  </span>
                ) : (
                  <Link href={item.path} className="text-royal hover:text-navy transition-colors">
                    {item.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
