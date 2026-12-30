import Link from 'next/link';
import { ArrowRight, Layers, Scissors } from 'lucide-react';
import { Hero } from '@/components/Hero';
import { MachineCard } from '@/components/MachineCard';
import { MachineRecommender } from '@/components/MachineRecommender';
import { CompanyTimeline } from '@/components/CompanyTimeline';
import { FaqSection } from '@/components/FaqSection';
import { DynamicIcon } from '@/components/IconMap';
import { COMPANY_INFO } from '@/data/company';
import { MACHINES } from '@/data/machines';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'PVC ID Card Fusing Machine Manufacturer in India | Universal Fusing Systems',
  description:
    'Universal Fusing Systems (UFS) manufactures heavy-duty hydraulic PVC ID card fusing machines (A5, A4, A3) and automatic motorized ID card cutters in Pune, India since 2010.',
  path: '/',
  keywords: [
    'PVC ID card fusing machine manufacturer',
    'ID card fusing machine',
    'PVC card making machine',
    'Automatic ID card cutter machine',
    'ID card machine manufacturer in Pune',
    'PVC card fusing machine manufacturer in India',
  ],
});

export default function HomePage() {
  return (
    <main>
      <Hero />

      {/* Company Statistics Strip */}
      <section className="border-b border-slate-200 bg-white py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {COMPANY_INFO.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-slate-200 border-l-4 border-l-royal bg-surface p-4 sm:p-5"
              >
                <p className="text-2xl sm:text-3xl font-extrabold text-navy">{stat.value}</p>
                <p className="mt-1 text-sm font-bold text-royal">{stat.label}</p>
                <p className="mt-0.5 text-xs text-slate-600">{stat.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-16 lg:py-20 bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-widest text-cyan">
                About Universal Fusing Systems
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-navy tracking-tight">
                Manufacturing Expertise in PVC ID Card Machinery Since 2010
              </h2>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Established in 2010 in Dhayari, Pune, Maharashtra, Universal Fusing Systems (UFS) manufactures heavy-duty hydraulic automatic and semi-automatic PVC ID card fusing machines and automatic motorized ID card cutters.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Every machine is built with quality-focused production, backed by responsive online technical support, customized zero-damage road packaging, and flexible configurations tailored to your daily card output.
            </p>
            <div className="flex flex-wrap gap-4 pt-1">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-xl bg-navy px-5 py-2.5 text-sm font-bold text-white hover:bg-royal transition-colors"
              >
                <span>Company Factsheet &amp; Story</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-navy hover:border-royal transition-colors"
              >
                <span>Contact Pune Factory</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="rounded-2xl bg-white p-5 border border-slate-200 shadow-sm">
              <p className="text-[11px] font-bold uppercase tracking-wider text-cyan">Leadership</p>
              <p className="mt-1.5 font-extrabold text-navy">{COMPANY_INFO.ceo}</p>
              <p className="text-xs text-slate-500 mt-0.5">Company CEO</p>
            </div>
            <div className="rounded-2xl bg-white p-5 border border-slate-200 shadow-sm">
              <p className="text-[11px] font-bold uppercase tracking-wider text-cyan">Capacity Range</p>
              <p className="mt-1.5 font-extrabold text-navy">1,000 – 50,000</p>
              <p className="text-xs text-slate-500 mt-0.5">Cards per day</p>
            </div>
            <div className="rounded-2xl bg-white p-5 border border-slate-200 shadow-sm">
              <p className="text-[11px] font-bold uppercase tracking-wider text-cyan">Warranty</p>
              <p className="mt-1.5 font-extrabold text-navy">2 to 5 Years</p>
              <p className="text-xs text-slate-500 mt-0.5">Plus online service</p>
            </div>
            <div className="rounded-2xl bg-white p-5 border border-slate-200 shadow-sm">
              <p className="text-[11px] font-bold uppercase tracking-wider text-cyan">GST Verified</p>
              <p className="mt-1.5 font-bold text-navy font-mono text-xs">{COMPANY_INFO.gst}</p>
              <p className="text-xs text-slate-500 mt-0.5">Individual Proprietor</p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories — Bento Grid */}
      <section className="py-16 bg-white border-y border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-cyan">
                Equipment Lineup
              </p>
              <h2 className="mt-2 text-2xl sm:text-4xl font-extrabold text-navy tracking-tight">
                Product Categories
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md">
              Complete PVC card lamination and precision die-cutting equipment engineered for continuous commercial operation.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Large Bento Tile: PVC Fusing Machines */}
            <div className="lg:col-span-7 lg:row-span-2 rounded-2xl border border-slate-200 bg-gradient-to-br from-surface to-white p-6 sm:p-8 flex flex-col justify-between gap-6 hover:border-royal/40 transition-colors">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-royal/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-royal">
                  <Layers className="h-3.5 w-3.5" />
                  11 Industrial Models
                </span>
                <h3 className="text-2xl font-extrabold text-navy">
                  PVC ID Card Fusing Machines
                </h3>
                <p className="text-sm text-slate-600 max-w-lg">
                  A5, A4, and A3 single to five-tray hydraulic fusing systems with air &amp; water cooling, glossy/matte plates, and 1,000 to 50,000 cards/day output.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                <img
                  src="/images/machine-a3-three-tray.webp"
                  alt="PVC ID Card Fusing Machines manufactured by UFS Pune"
                  width={200}
                  height={260}
                  loading="lazy"
                  className="h-48 w-auto object-contain rounded-xl bg-white p-3 border border-slate-200"
                />
                <div className="space-y-3 text-center sm:text-left">
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="rounded-lg bg-white border border-slate-200 p-2.5">
                      <span className="block text-slate-500">Pressure</span>
                      <strong className="text-navy">100–200 Bar</strong>
                    </div>
                    <div className="rounded-lg bg-white border border-slate-200 p-2.5">
                      <span className="block text-slate-500">Warranty</span>
                      <strong className="text-navy">2 Years</strong>
                    </div>
                  </div>
                  <Link
                    href="/pvc-id-card-fusing-machines"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-royal px-4 py-2.5 text-xs font-bold text-white hover:bg-navy transition-colors"
                  >
                    <span>Explore Fusing Machines</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Bento Tile 2: Automatic Card Cutter */}
            <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-surface p-6 flex items-center gap-5 hover:border-royal/40 transition-colors">
              <img
                src="/images/machine-id-cutter.webp"
                alt="Automatic Motorized ID Card Cutters manufactured by UFS"
                width={130}
                height={130}
                loading="lazy"
                className="h-28 w-28 object-contain rounded-xl bg-white p-2 border border-slate-200 shrink-0"
              />
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-cyan/15 px-2.5 py-0.5 text-[11px] font-bold text-royal">
                  <Scissors className="h-3 w-3" />
                  5-Year Warranty
                </span>
                <h3 className="text-lg font-extrabold text-navy">
                  Automatic Motorized ID Card Cutters
                </h3>
                <p className="text-xs text-slate-600">
                  54mm &times; 85mm precision die punch at 1,000 cards/hr on 220V.
                </p>
                <Link
                  href="/products/automatic-id-card-cutter"
                  className="inline-flex items-center gap-1 text-xs font-bold text-royal hover:text-navy"
                >
                  <span>View Cutter</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Bento Tile 3 & 4: Power Series */}
            <Link
              href="/products?category=a5-a4"
              className="lg:col-span-2 rounded-2xl border border-slate-200 bg-navy text-white p-5 flex flex-col justify-between hover:bg-royal transition-colors"
            >
              <span className="text-[11px] font-bold uppercase tracking-wider text-cyan">
                230V Single Phase
              </span>
              <div>
                <p className="text-lg font-extrabold">A5 &amp; A4 Series</p>
                <p className="text-xs text-slate-300 mt-1">1,000 – 6,000/day</p>
              </div>
            </Link>

            <Link
              href="/products?category=a3"
              className="lg:col-span-3 rounded-2xl border border-slate-200 bg-royal text-white p-5 flex flex-col justify-between hover:bg-navy transition-colors"
            >
              <span className="text-[11px] font-bold uppercase tracking-wider text-cyan">
                415V Three Phase
              </span>
              <div>
                <p className="text-lg font-extrabold">A3 Industrial Multi-Tray</p>
                <p className="text-xs text-slate-200 mt-1">10,000 – 50,000 cards/day</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive Machine Recommender */}
      <MachineRecommender />

      {/* Featured Products */}
      <section className="py-16 lg:py-20 bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-cyan">
                Complete Range
              </p>
              <h2 className="mt-2 text-2xl sm:text-4xl font-extrabold text-navy tracking-tight">
                Featured UFS Machines
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href="/products?category=a5-a4"
                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-navy hover:border-royal"
              >
                A5 &amp; A4 Series
              </Link>
              <Link
                href="/products?category=a3"
                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-navy hover:border-royal"
              >
                A3 Series
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 rounded-lg bg-royal px-3.5 py-1.5 text-xs font-bold text-white hover:bg-navy"
              >
                <span>Compare All 12</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {MACHINES.map((machine) => (
              <MachineCard key={machine.slug} machine={machine} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose UFS */}
      <section className="py-16 lg:py-20 bg-white border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-cyan">
                Why Choose UFS
              </p>
              <h2 className="mt-2 text-2xl sm:text-4xl font-extrabold text-navy tracking-tight">
                Built for Industrial Reliability
              </h2>
            </div>
            <Link
              href="/why-choose-us"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-royal hover:text-navy"
            >
              <span>Learn More About UFS Quality</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {COMPANY_INFO.whyChooseUs.map((item, idx) => (
              <div
                key={item.title}
                className="group rounded-2xl border border-slate-200 bg-surface p-6 hover:bg-white hover:border-royal/40 hover:shadow-md transition-all"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-royal text-white group-hover:bg-navy transition-colors">
                    <DynamicIcon name={item.icon} className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-extrabold text-slate-400">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="text-base font-bold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Applications */}
      <section className="py-16 lg:py-20 bg-surface border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-cyan">
                Card Solutions
              </p>
              <h2 className="mt-2 text-2xl sm:text-4xl font-extrabold text-navy tracking-tight">
                Applications Across Industries
              </h2>
            </div>
            <Link
              href="/applications"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-royal hover:text-navy"
            >
              <span>View All Applications</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {COMPANY_INFO.applications.map((app) => (
              <div
                key={app.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between gap-4 hover:border-cyan transition-colors"
              >
                <div>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-cyan/10 text-royal mb-4">
                    <DynamicIcon name={app.icon} className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-navy">{app.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{app.description}</p>
                </div>
                <Link
                  href="/quote"
                  className="text-xs font-bold text-royal hover:text-navy"
                >
                  Enquire &rarr;
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company History Timeline */}
      <CompanyTimeline />

      {/* Technical FAQ */}
      <FaqSection />

      {/* Call To Action */}
      <section className="bg-gradient-to-r from-navy via-royal to-navy py-16 text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Looking for the Right ID Card Manufacturing Machine?
          </h2>
          <p className="text-slate-200 text-base sm:text-lg max-w-2xl mx-auto">
            Connect with our team to find the right machinery for your production requirements.
          </p>
          <div className="pt-2">
            <Link
              href="/quote"
              className="inline-flex items-center gap-2 rounded-xl bg-cyan px-7 py-4 text-sm font-bold text-navy shadow-lg hover:bg-white transition-colors"
            >
              <span>Get a Free Quote</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
