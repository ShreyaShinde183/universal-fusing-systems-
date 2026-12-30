import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CompanyTimeline } from '@/components/CompanyTimeline';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'About Universal Fusing Systems | ID Card Machinery Manufacturer Pune',
  description:
    'Established in 2010 in Dhayari, Pune, Maharashtra, Universal Fusing Systems (UFS) manufactures hydraulic PVC ID card fusing machines and automatic motorized card cutters.',
  path: '/about',
  keywords: [
    'Universal Fusing Systems',
    'ID card machine manufacturer in Pune',
    'PVC card making machine manufacturer Maharashtra',
  ],
});

export default function AboutPage() {
  return (
    <main className="bg-surface">
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'About Us', path: '/about' }]} />
      <section className="bg-navy text-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-cyan">Company Profile</p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold tracking-tight">
            About Universal Fusing Systems
          </h1>
          <p className="mt-3 max-w-2xl text-slate-300">
            Engineering reliable PVC ID card fusing machines and motorized card cutters in Pune, India since {COMPANY_INFO.established}.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-6 text-slate-700 leading-relaxed">
            <h2 className="text-2xl font-extrabold text-navy">
              Dedicated to Quality Identity Card Manufacturing Equipment
            </h2>
            <p>
              Established in <strong>{COMPANY_INFO.established}</strong>,{' '}
              <strong>{COMPANY_INFO.name} (UFS)</strong> manufactures a comprehensive range of hydraulic automatic and semi-automatic PVC ID card fusing machines as well as automatic motorized ID card cutters.
            </p>
            <p>
              Guided by <strong>{COMPANY_INFO.ceo} (CEO)</strong> and a focused technical team, our machines are assembled using tested industrial components and inspected against strict quality checks prior to dispatch.
            </p>
            <p>
              Whether you are launching a school/college ID card bureau with an <strong>82 kg UFS A5</strong> machine or scaling a factory line with our <strong>50,000 cards/day UFS A3 Five Tray</strong> system, we deliver plug-and-start reliability, zero-damage customized road packaging, and responsive online technical support.
            </p>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
              <h3 className="text-lg font-bold text-navy">Our Business Roles</h3>
              <div className="flex flex-wrap gap-2">
                {COMPANY_INFO.additionalBusiness.map((role) => (
                  <span
                    key={role}
                    className="rounded-full bg-surface border border-slate-200 px-3 py-1 text-xs font-semibold text-navy"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-xl bg-royal px-6 py-3 text-sm font-bold text-white hover:bg-navy transition-colors"
              >
                <span>Browse All Machines</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-extrabold text-navy border-b-2 border-royal pb-3 mb-5">
                Company Factsheet
              </h2>
              <dl className="divide-y divide-slate-100 text-sm">
                {[
                  ['Company Name', COMPANY_INFO.name],
                  ['Brand Name', COMPANY_INFO.shortName],
                  ['Company CEO', COMPANY_INFO.ceo],
                  ['Year of Establishment', COMPANY_INFO.established],
                  ['Legal Status of Firm', COMPANY_INFO.legalStatus],
                  ['Total Employees', COMPANY_INFO.teamSize],
                  ['Annual Turnover', COMPANY_INFO.annualTurnover],
                  ['PAN No.', COMPANY_INFO.pan],
                  ['GST No.', COMPANY_INFO.gst],
                  ['Payment Modes', COMPANY_INFO.paymentModes.join(', ')],
                  ['Shipment Mode', COMPANY_INFO.shipmentMode],
                ].map(([label, value]) => (
                  <div key={label} className="py-3 flex justify-between gap-4">
                    <dt className="text-slate-500 font-medium">{label}</dt>
                    <dd className="font-bold text-navy text-right">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>
      </section>

      <CompanyTimeline />
    </main>
  );
}
