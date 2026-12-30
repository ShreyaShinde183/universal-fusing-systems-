import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';
import { DynamicIcon } from '@/components/IconMap';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'ID Card Manufacturing Applications | School, Corporate, RF/UHF & Loyalty',
  description:
    'ID card applications manufactured using UFS PVC fusing and cutting machines: School & College IDs, Corporate IDs, RF/UHF, Magnetic Stripe, Barcode, Membership & Loyalty cards.',
  path: '/applications',
  keywords: [
    'School ID card manufacturing machine',
    'Corporate ID card manufacturing machine',
    'RF UHF card fusing machine',
  ],
});

export default function ApplicationsPage() {
  return (
    <main className="bg-surface">
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Applications', path: '/applications' }]} />
      <section className="bg-navy text-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-cyan">
            Identity Card Solutions
          </p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold tracking-tight">
            Applications &amp; Card Types
          </h1>
          <p className="mt-3 max-w-2xl text-slate-300">
            UFS fusing machines and motorized cutters support glossy and matte PVC lamination across 0.3mm to 0.8mm standard card thicknesses.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {COMPANY_INFO.applications.map((app) => (
            <article
              key={app.title}
              className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm flex flex-col justify-between gap-5"
            >
              <div>
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-royal text-white mb-5">
                  <DynamicIcon name={app.icon} className="h-6 w-6" />
                </div>
                <h2 className="text-xl font-bold text-navy">{app.title}</h2>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                  {app.description}
                </p>
              </div>
              <Link
                href="/quote"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-royal hover:text-navy"
              >
                <span>Enquire for This Application</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
