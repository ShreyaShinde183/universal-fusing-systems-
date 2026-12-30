import { EnquiryForm } from '@/components/EnquiryForm';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { COMPANY_INFO } from '@/data/company';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Request a Quote | PVC ID Card Fusing & Cutting Machines',
  description:
    'Request pricing and technical consultation for UFS PVC ID card fusing machines and automatic motorized ID card cutters.',
  path: '/quote',
  keywords: [
    'Request a Quote',
    'PVC ID Card Fusing Machine Price Enquiry',
    'Automatic ID Card Cutter Enquiry',
  ],
});

export default async function QuotePage({
  searchParams,
}: {
  searchParams: Promise<{ product?: string }>;
}) {
  const params = await searchParams;
  const defaultProduct = params.product || '';

  return (
    <main className="bg-surface">
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Request a Quote', path: '/quote' }]} />
      <section className="bg-navy text-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-cyan">
            Custom Quotation
          </p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold tracking-tight">
            Request a Quote
          </h1>
          <p className="mt-3 max-w-2xl text-slate-300">
            Tell us your daily card production volume and preferred model. Our team will send a tailored quotation with shipping and warranty details.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6">
          <EnquiryForm defaultProduct={defaultProduct} />
          <p className="text-center text-xs text-slate-500">
            Prefer direct assistance? Call{' '}
            <a href={`tel:${COMPANY_INFO.phoneRaw}`} className="font-bold text-royal">
              {COMPANY_INFO.phone}
            </a>{' '}
            or email{' '}
            <a href={`mailto:${COMPANY_INFO.email}`} className="font-bold text-royal">
              {COMPANY_INFO.email}
            </a>
            .
          </p>
        </div>
      </section>
    </main>
  );
}
