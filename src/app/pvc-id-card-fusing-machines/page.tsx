import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { MACHINES } from '@/data/machines';
import { MachineCard } from '@/components/MachineCard';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'PVC ID Card Fusing Machines Manufacturer in India',
  description:
    'Explore 11 heavy-duty hydraulic PVC ID card fusing machines (A5, A4, A3 single to five tray) manufactured by Universal Fusing Systems in Pune, India.',
  path: '/pvc-id-card-fusing-machines',
  keywords: [
    'PVC ID card fusing machine manufacturer',
    'PVC card fusing machine manufacturer in India',
    'Hydraulic PVC card fusing machine',
    'ID card machine manufacturer in Pune',
  ],
});

export default function PvcFusingMachinesPage() {
  const fusingMachines = MACHINES.filter((m) => m.category === 'fusing');

  return (
    <main className="bg-surface">
      <Breadcrumbs
        items={[
          { name: 'Home', path: '/' },
          { name: 'Products', path: '/products' },
          { name: 'PVC ID Card Fusing Machines', path: '/pvc-id-card-fusing-machines' },
        ]}
      />

      <section className="bg-navy text-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-cyan">
            Manufactured in Pune Since 2010
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            PVC ID Card Fusing Machines
          </h1>
          <p className="max-w-3xl text-slate-300">
            Heavy-duty A5, A4, and A3 hydraulic PVC card fusing machines engineered for 1,000 to 50,000 cards per day with air-with-water cooling, glossy/matte plates, and 2-year manufacturing warranty.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {fusingMachines.map((machine) => (
              <MachineCard key={machine.slug} machine={machine} />
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-extrabold text-navy">
                Need an Automatic ID Card Cutter Too?
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Pair your fusing machine with our 54mm &times; 85mm motorized cutter (1,000 cards/hour, 5-year warranty).
              </p>
            </div>
            <Link
              href="/products/automatic-id-card-cutter"
              className="inline-flex items-center gap-2 rounded-xl bg-royal px-5 py-3 text-sm font-bold text-white hover:bg-navy transition-colors shrink-0"
            >
              <span>View Card Cutter</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
