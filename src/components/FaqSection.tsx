import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const FAQS = [
  {
    q: 'What is the daily production range of UFS PVC ID card fusing machines?',
    a: 'UFS offers 11 fusing models ranging from 1,000 cards/day (UFS A5) and 3,000–15,000 cards/day (UFS A4 1–5 tray) up to 10,000–50,000 cards/day (UFS A3 1–5 tray).',
  },
  {
    q: 'Do UFS fusing machines require three-phase electricity?',
    a: 'No—UFS A5 (0.8 KW), UFS A4 (2.4 KW), UFS A4 Double Tray (3.0 KW), and the Automatic ID Card Cutter (220V 5A) run on standard single-phase power. A4 3–5 Tray and all A3 models require 415V three-phase power.',
  },
  {
    q: 'What warranty and technical support are provided?',
    a: 'All UFS PVC ID card fusing machines carry a 2-year manufacturing warranty, and the Automatic Motorized ID Card Cutter carries a 5-year manufacturing warranty, both supported with online technical service.',
  },
  {
    q: 'Can UFS machines laminate RF/UHF, magnetic stripe, and barcode cards?',
    a: 'Yes. With 100–200 Bar hydraulic pressure, glossy/matte plates, and air-with-water cooling, UFS machines support School/College IDs, Corporate IDs, Membership, Loyalty, Magnetic Stripe, RF/UHF, and Barcode cards.',
  },
];

export function FaqSection() {
  return (
    <section className="py-16 bg-white border-t border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-4">
          <p className="text-xs font-bold uppercase tracking-widest text-cyan">
            Buyer Questions
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-navy tracking-tight">
            Frequently Asked Technical Questions
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Quick answers on power connections, daily card output, cooling, and warranty support. Explore our detailed guides for deeper comparisons.
          </p>
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-royal hover:text-navy"
          >
            <span>Browse All 8 Manufacturing Guides</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="lg:col-span-7 space-y-3">
          {FAQS.map((item) => (
            <details
              key={item.q}
              name="ufs-faq"
              className="group rounded-2xl border border-slate-200 bg-surface p-5 open:bg-white open:shadow-sm transition-all"
            >
              <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-bold text-navy text-sm sm:text-base">
                <span>{item.q}</span>
                <span className="text-royal text-lg font-bold group-open:rotate-45 transition-transform">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
