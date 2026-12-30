import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';
import { DynamicIcon } from '@/components/IconMap';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Why Choose Universal Fusing Systems (UFS) | Made in India Since 2010',
  description:
    'Discover why businesses choose Universal Fusing Systems (UFS): heavy-duty Made in India machinery, 2–5 year warranty, online technical support, and customized solutions.',
  path: '/why-choose-us',
  keywords: [
    'Heavy-Duty Machinery',
    'Online Technical Support',
    '2 to 5 Year Manufacturing Warranty',
    'Customized Packaging',
    'Plug and Start',
  ],
});

export default function WhyChooseUsPage() {
  return (
    <main className="bg-surface">
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Why Choose Us', path: '/why-choose-us' }]} />
      <section className="bg-navy text-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-cyan">
            The UFS Advantage
          </p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold tracking-tight">
            Why Choose Universal Fusing Systems?
          </h1>
          <p className="mt-3 max-w-2xl text-slate-300">
            Transparent deals, heavy-duty engineering, and dependable after-sales support since 2010.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {COMPANY_INFO.whyChooseUs.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-royal text-white mb-4">
                <DynamicIcon name={item.icon} className="h-5 w-5" />
              </div>
              <h2 className="text-base font-bold text-navy">{item.title}</h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/quote"
            className="inline-flex items-center gap-2 rounded-xl bg-royal px-6 py-3.5 text-sm font-bold text-white hover:bg-navy transition-colors"
          >
            <span>Request a Free Consultation</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
