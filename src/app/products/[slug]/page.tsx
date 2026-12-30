import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CheckCircle2, MessageCircle, Info, Phone, FileDown } from 'lucide-react';
import { MACHINES, getMachineBySlug } from '@/data/machines';
import { COMPANY_INFO } from '@/data/company';
import { ProductGallery } from '@/components/ProductGallery';
import { ProductSpecsTabs } from '@/components/ProductSpecsTabs';
import { EnquiryForm } from '@/components/EnquiryForm';
import { MachineCard } from '@/components/MachineCard';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { buildMetadata, getProductSchema } from '@/lib/seo';

export function generateStaticParams() {
  return MACHINES.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const machine = getMachineBySlug(slug);
  if (!machine) return { title: 'Machine Not Found' };

  return buildMetadata({
    title: machine.seoTitle,
    description: machine.seoDescription,
    path: `/products/${machine.slug}`,
    image: machine.images[0].replace('.webp', '.jpg'),
    keywords: [
      machine.name,
      machine.shortName,
      machine.series,
      machine.phase,
      machine.dailyCapacity,
      machine.cooling,
      machine.category === 'fusing'
        ? 'PVC ID Card Fusing Machine'
        : 'Automatic Motorized ID Card Cutter',
      'Heavy-Duty PVC ID Card Machine',
    ],
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const machine = getMachineBySlug(slug);
  if (!machine) notFound();

  const related = MACHINES.filter((m) => m.slug !== machine.slug).slice(0, 3);

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.phoneRaw}?text=${encodeURIComponent(
    `Hello Universal Fusing Systems, I would like to request a quote for ${machine.name} (${machine.dailyCapacity}).`
  )}`;

  return (
    <main className="bg-surface pb-20 lg:pb-12">
      <JsonLd data={getProductSchema(machine)} />
      <Breadcrumbs
        items={[
          { name: 'Home', path: '/' },
          { name: 'Products', path: '/products' },
          { name: machine.name, path: `/products/${machine.slug}` },
        ]}
      />

      {/* Main Product Overview */}
      <section className="py-10 lg:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <ProductGallery
              images={machine.images}
              name={machine.name}
              altText={machine.altText}
            />
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="inline-block rounded-full bg-cyan/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-royal">
                {machine.series} &bull; {machine.phase}
              </span>
              <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold text-navy tracking-tight">
                {machine.name}
              </h1>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                {machine.extendedOverview}
              </p>
            </div>

            {/* Key Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                <span className="block text-[11px] font-semibold uppercase text-slate-500">
                  Daily Output
                </span>
                <span className="mt-1 block text-sm font-extrabold text-navy">
                  {machine.dailyCapacity}
                </span>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                <span className="block text-[11px] font-semibold uppercase text-slate-500">
                  Power
                </span>
                <span className="mt-1 block text-sm font-extrabold text-navy">
                  {machine.powerRating.split(' (')[0]}
                </span>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                <span className="block text-[11px] font-semibold uppercase text-slate-500">
                  Weight
                </span>
                <span className="mt-1 block text-sm font-extrabold text-navy">
                  {machine.weight}
                </span>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                <span className="block text-[11px] font-semibold uppercase text-slate-500">
                  Pricing
                </span>
                <span className="mt-1 block text-sm font-extrabold text-royal">
                  Request a Quote
                </span>
              </div>
            </div>

            {/* Machine Features */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-base font-bold text-navy mb-3">Key Machine Features</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-700">
                {machine.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-cyan shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {machine.verificationNote && (
              <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900">
                <Info className="h-4 w-4 shrink-0 mt-0.5 text-amber-600" />
                <div>
                  <strong>Catalogue Verification Note:</strong> {machine.verificationNote}
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-3">
              <a
                href="#product-enquiry"
                className="inline-flex items-center justify-center rounded-xl bg-royal px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-navy transition-colors"
              >
                Request a Quote
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-emerald-700 transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Enquire on WhatsApp</span>
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-navy hover:border-royal transition-colors"
              >
                <Phone className="h-4 w-4 text-royal" />
                <span>Contact Manufacturer</span>
              </Link>
              <Link
                href={`/quote?product=${encodeURIComponent(`${machine.name} - Catalogue Request`)}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-navy hover:border-royal transition-colors"
              >
                <FileDown className="h-4 w-4 text-royal" />
                <span>Download Catalogue</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Specifications Tabs + Enquiry Form */}
      <section className="py-10 bg-white border-y border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6">
            <h2 className="text-2xl font-extrabold text-navy mb-5">
              Detailed Technical Specifications
            </h2>
            <ProductSpecsTabs machine={machine} />
          </div>

          <div className="lg:col-span-6" id="product-enquiry">
            <h2 className="text-2xl font-extrabold text-navy mb-5">
              Enquire About {machine.name}
            </h2>
            <EnquiryForm defaultProduct={machine.name} compact />
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-navy mb-6">Related UFS Machines</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((m) => (
              <MachineCard key={m.slug} machine={m} />
            ))}
          </div>
        </div>
      </section>

      {/* Sticky Mobile Enquiry Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 border-t border-slate-200 bg-white/95 backdrop-blur-md p-3 flex gap-2 shadow-lg">
        <a
          href="#product-enquiry"
          className="flex-1 inline-flex items-center justify-center rounded-lg bg-royal py-2.5 text-xs font-bold text-white"
        >
          Request a Quote
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white"
        >
          <MessageCircle className="h-4 w-4" />
          <span>WhatsApp</span>
        </a>
      </div>
    </main>
  );
}
