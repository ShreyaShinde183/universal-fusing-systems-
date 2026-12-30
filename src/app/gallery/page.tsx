import Link from 'next/link';
import { MACHINES } from '@/data/machines';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'UFS Machinery Gallery | PVC ID Card Fusing & Cutting Machines',
  description:
    'Visual gallery of Universal Fusing Systems (UFS) A5, A4, and A3 PVC ID card fusing machines and automatic motorized ID card cutters.',
  path: '/gallery',
  keywords: [
    'UFS A5',
    'UFS A4',
    'UFS A4 Double Tray',
    'UFS A3',
    'UFS A3 Five Tray',
    'Automatic Motorized ID Card Cutter',
  ],
});

const GALLERY_ITEMS = [
  { title: 'UFS A5 / A4 Tabletop Fusing Machine', image: '/images/machine-a5-a4.webp', slug: 'ufs-a5' },
  { title: 'UFS A4 Double Tray (Automatic)', image: '/images/machine-a4-double-auto.webp', slug: 'ufs-a4-double-tray' },
  { title: 'UFS A4 Double Tray (Manual Lever)', image: '/images/machine-a4-double-manual.webp', slug: 'ufs-a4-double-tray' },
  { title: 'UFS A4 Multi-Tray Industrial Cabinet', image: '/images/machine-a4-three-tray.webp', slug: 'ufs-a4-three-tray' },
  { title: 'UFS A3 Single Tray Automatic', image: '/images/machine-a3-single.webp', slug: 'ufs-a3' },
  { title: 'UFS A3 Double Tray (Automatic)', image: '/images/machine-a3-double-auto.webp', slug: 'ufs-a3-double-tray' },
  { title: 'UFS A3 Double Tray (Manual Lever)', image: '/images/machine-a3-double-manual.webp', slug: 'ufs-a3-double-tray' },
  { title: 'UFS A3 Three Tray', image: '/images/machine-a3-three-tray.webp', slug: 'ufs-a3-three-tray' },
  { title: 'UFS A3 Four Tray', image: '/images/machine-a3-four-tray.webp', slug: 'ufs-a3-four-tray' },
  { title: 'UFS A3 Five Tray (50,000 Cards/Day)', image: '/images/machine-a3-five-tray.webp', slug: 'ufs-a3-five-tray' },
  { title: 'Automatic Motorized ID Card Cutter', image: '/images/machine-id-cutter.webp', slug: 'automatic-id-card-cutter' },
];

export default function GalleryPage() {
  return (
    <main className="bg-surface">
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Gallery', path: '/gallery' }]} />
      <section className="bg-navy text-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-cyan">
            Machine Showcase
          </p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold tracking-tight">
            UFS Machinery Gallery
          </h1>
          <p className="mt-3 max-w-2xl text-slate-300">
            Actual photographs of our {MACHINES.length}-model PVC ID card fusing and cutting lineup.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
            {GALLERY_ITEMS.map((item) => (
              <Link
                key={item.title}
                href={`/products/${item.slug}`}
                className="break-inside-avoid block group rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-lg transition-all"
              >
                <div className="bg-white p-6 flex items-center justify-center border-b border-slate-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    width={380}
                    height={320}
                    loading="lazy"
                    className="w-auto max-h-80 object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4 flex items-center justify-between gap-2">
                  <h2 className="text-sm font-bold text-navy group-hover:text-royal transition-colors">
                    {item.title}
                  </h2>
                  <span className="text-xs font-bold text-cyan shrink-0">Specs &rarr;</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
