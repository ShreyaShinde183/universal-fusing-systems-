'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Calculator, Zap, Layers, ArrowRight, CheckCircle2 } from 'lucide-react';
import { MACHINES } from '@/data/machines';

const SLIM_FUSING = MACHINES.filter((m) => m.category === 'fusing').map((m) => ({
  slug: m.slug,
  name: m.name,
  shortName: m.shortName,
  phase: m.phase,
  dailyCapacity: m.dailyCapacity,
  powerRating: m.powerRating,
  shortDescription: m.shortDescription,
  image: m.images[0],
  altText: m.altText,
}));

const CUTTER_INFO = {
  slug: 'automatic-id-card-cutter',
  name: 'Automatic ID Card Cutter',
};

const VOLUME_OPTIONS = [
  { id: '1000', label: 'Up to 1,000 cards/day', min: 0, max: 1000 },
  { id: '3000', label: '1,500 – 3,000 cards/day', min: 1001, max: 3000 },
  { id: '6000', label: '3,500 – 6,000 cards/day', min: 3001, max: 6000 },
  { id: '15000', label: '7,000 – 15,000 cards/day', min: 6001, max: 15000 },
  { id: '30000', label: '16,000 – 30,000 cards/day', min: 15001, max: 30000 },
  { id: '50000', label: '31,000 – 50,000 cards/day', min: 30001, max: 50000 },
];

function parseDailyMax(dailyCapacity: string): number {
  const match = dailyCapacity.replace(/,/g, '').match(/(\d+)/);
  return match ? parseInt(match[1], 10) : 0;
}

export function MachineRecommender() {
  const [volumeId, setVolumeId] = useState('6000');
  const [phase, setPhase] = useState<'any' | 'Single Phase' | 'Three Phase'>('any');
  const [format, setFormat] = useState<'any' | 'A5' | 'A4' | 'A3'>('any');

  const recommendation = useMemo(() => {
    const target = VOLUME_OPTIONS.find((v) => v.id === volumeId) || VOLUME_OPTIONS[2];

    const matches = SLIM_FUSING.filter((m) => {
      const cap = parseDailyMax(m.dailyCapacity);
      const phaseOk = phase === 'any' || m.phase === phase;
      const formatOk =
        format === 'any' ||
        (format === 'A5' && m.slug === 'ufs-a5') ||
        (format === 'A4' && m.slug.startsWith('ufs-a4')) ||
        (format === 'A3' && m.slug.startsWith('ufs-a3'));
      return cap >= target.min && phaseOk && formatOk;
    });

    if (matches.length > 0) {
      return matches.sort(
        (a, b) => parseDailyMax(a.dailyCapacity) - parseDailyMax(b.dailyCapacity)
      )[0];
    }

    const fallback = SLIM_FUSING.filter((m) => {
      const phaseOk = phase === 'any' || m.phase === phase;
      const formatOk =
        format === 'any' ||
        (format === 'A5' && m.slug === 'ufs-a5') ||
        (format === 'A4' && m.slug.startsWith('ufs-a4')) ||
        (format === 'A3' && m.slug.startsWith('ufs-a3'));
      return phaseOk && formatOk;
    });
    return fallback[fallback.length - 1] || SLIM_FUSING[2];
  }, [volumeId, phase, format]);

  const cutter = CUTTER_INFO;

  return (
    <section className="py-16 bg-navy text-white relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-cyan/15 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Controls */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-cyan">
                <Calculator className="h-4 w-4" />
                <span>Interactive Machine Finder</span>
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight">
                Find the Right UFS Machine for Your Daily Output
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                Select your target production volume, facility power supply, and preferred sheet format to see the matching UFS model.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                  1. Target Daily Card Volume
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {VOLUME_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setVolumeId(opt.id)}
                      className={`rounded-lg px-3 py-2 text-xs font-semibold text-left border transition-colors ${
                        volumeId === opt.id
                          ? 'bg-cyan text-navy border-cyan font-bold'
                          : 'bg-white/5 text-slate-200 border-white/15 hover:bg-white/10'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="rec-phase" className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                    2. Available Power
                  </label>
                  <select
                    id="rec-phase"
                    value={phase}
                    onChange={(e) => setPhase(e.target.value as typeof phase)}
                    className="w-full rounded-lg border border-white/20 bg-white/10 px-3 py-2.5 text-sm text-white focus:border-cyan focus:outline-none"
                  >
                    <option value="any" className="text-navy">Any (230V or 415V)</option>
                    <option value="Single Phase" className="text-navy">Single Phase (230V)</option>
                    <option value="Three Phase" className="text-navy">Three Phase (415V)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="rec-format" className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                    3. Sheet Format
                  </label>
                  <select
                    id="rec-format"
                    value={format}
                    onChange={(e) => setFormat(e.target.value as typeof format)}
                    className="w-full rounded-lg border border-white/20 bg-white/10 px-3 py-2.5 text-sm text-white focus:border-cyan focus:outline-none"
                  >
                    <option value="any" className="text-navy">Any Plate Size</option>
                    <option value="A5" className="text-navy">A5 (105 × 300 mm)</option>
                    <option value="A4" className="text-navy">A4 (220 × 330 mm)</option>
                    <option value="A3" className="text-navy">A3 (330 × 485 mm)</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Recommendation Card */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-white text-navy p-6 shadow-2xl border border-white/20 space-y-5">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-cyan">
                  Recommended Configuration
                </span>
                <span className="rounded-full bg-surface px-2.5 py-1 text-[11px] font-bold text-navy">
                  {recommendation.phase}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-5 items-center">
                <img
                  src={recommendation.image}
                  alt={recommendation.altText}
                  width={160}
                  height={160}
                  loading="lazy"
                  className="h-36 w-36 object-contain rounded-xl bg-surface p-3 border border-slate-200 shrink-0"
                />
                <div className="space-y-2 flex-1">
                  <h3 className="text-xl font-extrabold text-navy">{recommendation.name}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {recommendation.shortDescription}
                  </p>
                  <div className="grid grid-cols-2 gap-2 pt-1 text-xs">
                    <div className="flex items-center gap-1.5 font-semibold text-navy">
                      <Layers className="h-3.5 w-3.5 text-royal" />
                      <span>{recommendation.dailyCapacity}</span>
                    </div>
                    <div className="flex items-center gap-1.5 font-semibold text-navy">
                      <Zap className="h-3.5 w-3.5 text-royal" />
                      <span>{recommendation.powerRating.split(' (')[0]}</span>
                    </div>
                  </div>
                </div>
              </div>

              {cutter && (
                <div className="rounded-xl bg-surface border border-slate-200 px-4 py-3 flex items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                    <span>
                      <strong>Recommended Pairing:</strong> {cutter.name} (1,000 cards/hr)
                    </span>
                  </div>
                  <Link
                    href={`/products/${cutter.slug}`}
                    className="font-bold text-royal hover:underline shrink-0"
                  >
                    View
                  </Link>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Link
                  href={`/products/${recommendation.slug}`}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 px-4 py-2.5 text-xs font-bold text-navy hover:border-royal transition-colors"
                >
                  <span>Full Specifications</span>
                </Link>
                <Link
                  href={`/quote?product=${encodeURIComponent(recommendation.name)}`}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-royal px-4 py-2.5 text-xs font-bold text-white hover:bg-navy transition-colors"
                >
                  <span>Request Quote for {recommendation.shortName}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
