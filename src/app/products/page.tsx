import Link from 'next/link';
import { ProductsFilterGrid } from '@/components/ProductsFilterGrid';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { MACHINES } from '@/data/machines';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'ID Card Manufacturing Machines | A5, A4, A3 Fusing & Card Cutters',
  description:
    'Browse all 12 UFS PVC ID card fusing machines and automatic motorized ID card cutters. Compare capacities from 1,000 to 50,000 cards/day, power, and warranty.',
  path: '/products',
  keywords: [
    'ID card manufacturing equipment',
    'PVC ID card manufacturing machine',
    'ID card punching machine',
    'PVC ID card machinery supplier Pune',
  ],
});

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const params = await searchParams;
  const initialCategory = params.category || 'all';

  return (
    <main className="bg-surface">
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Products', path: '/products' }]} />
      <section className="bg-navy text-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-cyan">
            UFS Machinery Catalogue
          </p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold tracking-tight">
            PVC ID Card Fusing &amp; Cutting Machines
          </h1>
          <p className="mt-3 max-w-2xl text-slate-300">
            Filter by machine series, power phase, or capacity. Every machine includes Plug &amp; Start calibration and online technical service.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProductsFilterGrid initialCategory={initialCategory} />
        </div>
      </section>

      {/* Comparison Matrix */}
      <section className="py-14 bg-white border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-navy mb-6">
            Technical Comparison Matrix
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-navy text-white text-xs uppercase tracking-wider">
                <tr>
                  <th className="px-4 py-3.5">Model</th>
                  <th className="px-4 py-3.5">Plate / Card Size</th>
                  <th className="px-4 py-3.5">Cycle Capacity</th>
                  <th className="px-4 py-3.5">Daily Capacity</th>
                  <th className="px-4 py-3.5">Power</th>
                  <th className="px-4 py-3.5">Weight</th>
                  <th className="px-4 py-3.5">Warranty</th>
                  <th className="px-4 py-3.5">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {MACHINES.map((m) => (
                  <tr key={m.slug} className="hover:bg-surface">
                    <td className="px-4 py-3 font-bold text-navy">
                      <Link href={`/products/${m.slug}`} className="hover:text-royal">
                        {m.name}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-slate-600">{m.plateSize}</td>
                    <td className="px-4 py-3 text-slate-700">{m.capacityCycle}</td>
                    <td className="px-4 py-3 font-semibold text-navy">{m.dailyCapacity}</td>
                    <td className="px-4 py-3 text-slate-600">{m.powerRating}</td>
                    <td className="px-4 py-3 text-slate-600">{m.weight}</td>
                    <td className="px-4 py-3 text-slate-600">{m.warranty.split(' &')[0]}</td>
                    <td className="px-4 py-3">
                      <Link
                        href={`/quote?product=${encodeURIComponent(m.name)}`}
                        className="text-xs font-bold text-royal hover:text-navy"
                      >
                        Request Quote &rarr;
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}
