import Link from 'next/link';
import { ArrowRight, Factory } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy text-white min-h-[460px] sm:min-h-[520px] flex items-center">
      {/* Full-bleed background banner image with subtle blur & dark-navy left scrim */}
      <img
        src="/images/hero-banner-1.webp"
        alt="Universal Fusing Systems PVC ID Card Fusing Machines and Card Cutter Lineup"
        width={1672}
        height={941}
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover object-center blur-[1.5px] scale-[1.02]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B1736]/90 via-[#0B1736]/65 to-[#0B1736]/20"
      />

      {/* Main Content */}
      <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-14">
        <div className="max-w-2xl space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan/40 bg-navy/60 px-3.5 py-1.5 text-xs font-semibold text-cyan backdrop-blur-sm">
            <Factory className="h-3.5 w-3.5" />
            <span>Direct Dispatch from Dhayari, Pune &bull; Since 2010</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12] text-white">
            Precision Engineering for Professional ID Card Manufacturing
          </h1>

          <p className="text-sm sm:text-base text-slate-100 leading-relaxed max-w-xl">
            Advanced PVC ID Card Fusing Machines and Automatic Card Cutting Solutions. Reliable heavy-duty machinery engineered for 1,000 to 50,000 cards per day.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-full bg-cyan px-6 py-3 text-sm font-bold text-navy shadow-lg hover:bg-white transition-colors"
            >
              <span>Our Products</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-navy/40 px-6 py-3 text-sm font-bold text-white backdrop-blur-sm hover:bg-white/20 transition-colors"
            >
              <span>Contact Sales</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
