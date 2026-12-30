'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight, Factory } from 'lucide-react';

const SLIDES = [
  {
    badge: 'Direct Dispatch from Dhayari, Pune • Since 2010',
    headline: 'Precision Engineering for Professional ID Card Manufacturing',
    description:
      'Advanced PVC ID Card Fusing Machines and Automatic Card Cutting Solutions. Reliable heavy-duty machinery engineered for 1,000 to 50,000 cards per day.',
    primaryLabel: 'Our Products',
    primaryHref: '/products',
    secondaryLabel: 'Contact Sales',
    secondaryHref: '/contact',
    image: '/images/hero-banner-1.webp',
    alt: 'Universal Fusing Systems PVC ID Card Fusing Machine and ID Card Samples',
  },
  {
    badge: '100–200 Bar Hydraulic • Air with Water Cooling',
    headline: 'Industrial A3 & A4 Multi-Tray Fusing & Cutting Systems',
    description:
      'Complete PVC ID card production line from compact A5 units to 5-tray A3 fusers and 5-year warranty motorized card cutters.',
    primaryLabel: 'Explore Fusing Range',
    primaryHref: '/pvc-id-card-fusing-machines',
    secondaryLabel: 'Request a Quote',
    secondaryHref: '/quote',
    image: '/images/hero-banner-2.webp',
    alt: 'Universal Fusing Systems Multi-Machine Industrial Showroom Lineup',
  },
];

export function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const slide = SLIDES[index];
  const prevSlide = () => setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length);
  const nextSlide = () => setIndex((i) => (i + 1) % SLIDES.length);

  return (
    <section className="relative overflow-hidden bg-navy text-white min-h-[460px] sm:min-h-[520px] flex items-center">
      {/* Blurred full-bleed background image without overlapping cards */}
      <img
        src={slide.image}
        alt={slide.alt}
        width={1672}
        height={941}
        fetchPriority="high"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center blur-[2px] scale-105 transition-opacity duration-500"
      />

      {/* Directional navy gradient scrim for crisp text contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B1736]/95 via-[#0B1736]/75 to-[#0B1736]/25"
      />

      {/* Left Arrow */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous slide"
        className="hidden sm:inline-flex absolute left-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 items-center justify-center rounded-full bg-white/15 border border-white/25 text-white hover:bg-white/25 transition-colors"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      {/* Right Arrow */}
      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next slide"
        className="hidden sm:inline-flex absolute right-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 items-center justify-center rounded-full bg-white/15 border border-white/25 text-white hover:bg-white/25 transition-colors"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Left-aligned Text Content (no overlapping machine boxes) */}
      <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-14 lg:px-16 py-14">
        <div className="max-w-xl space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan/40 bg-navy/60 px-3.5 py-1.5 text-xs font-semibold text-cyan backdrop-blur-sm">
            <Factory className="h-3.5 w-3.5" />
            <span>{slide.badge}</span>
          </div>

          {index === 0 ? (
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12] text-white">
              {slide.headline}
            </h1>
          ) : (
            <p className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12] text-white">
              {slide.headline}
            </p>
          )}

          <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
            {slide.description}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href={slide.primaryHref}
              className="inline-flex items-center gap-2 rounded-full bg-cyan px-6 py-3 text-sm font-bold text-navy shadow-lg hover:bg-white transition-colors"
            >
              <span>{slide.primaryLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={slide.secondaryHref}
              className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-navy/40 px-6 py-3 text-sm font-bold text-white backdrop-blur-sm hover:bg-white/20 transition-colors"
            >
              <span>{slide.secondaryLabel}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Pagination Indicators */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {SLIDES.map((s, i) => (
          <button
            key={s.headline}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-2 rounded-full transition-all ${
              i === index ? 'w-7 bg-cyan' : 'w-2 bg-white/40 hover:bg-white/70'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
