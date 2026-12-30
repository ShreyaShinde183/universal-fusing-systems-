import Link from 'next/link';
import { ArrowRight, Gauge, Zap } from 'lucide-react';
import type { Machine } from '@/data/machines';

interface MachineCardProps {
  machine: Machine;
}

export function MachineCard({ machine }: MachineCardProps) {
  return (
    <article className="group flex flex-col rounded-xl border border-slate-200 bg-white shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 overflow-hidden">
      <div className="relative aspect-[16/10] bg-white border-b border-slate-100 p-3 flex items-center justify-center overflow-hidden">
        <img
          src={machine.images[0]}
          alt={machine.altText}
          width={280}
          height={175}
          loading="lazy"
          className="max-h-32 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
        />
        <span className="absolute top-2 right-2 rounded-full bg-surface border border-slate-200 px-2 py-0.5 text-[10px] font-bold text-navy">
          {machine.phase}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-3.5 gap-2.5">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-cyan">
            {machine.series}
          </p>
          <h3 className="mt-0.5 text-base font-bold text-navy leading-snug">{machine.name}</h3>
          <p className="mt-1 text-xs text-slate-600 line-clamp-2 leading-relaxed">
            {machine.shortDescription}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 rounded-lg bg-surface p-2 text-xs">
          <div className="flex items-start gap-1.5">
            <Gauge className="h-3.5 w-3.5 text-royal shrink-0 mt-0.5" />
            <div>
              <span className="block text-[9px] uppercase tracking-wider text-slate-500 font-semibold">
                Output
              </span>
              <span className="font-bold text-navy text-[11px]">{machine.dailyCapacity}</span>
            </div>
          </div>
          <div className="flex items-start gap-1.5">
            <Zap className="h-3.5 w-3.5 text-royal shrink-0 mt-0.5" />
            <div>
              <span className="block text-[9px] uppercase tracking-wider text-slate-500 font-semibold">
                Power
              </span>
              <span className="font-bold text-navy text-[11px]">
                {machine.powerRating.split(' (')[0]}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-auto grid grid-cols-2 gap-2 pt-0.5">
          <Link
            href={`/products/${machine.slug}`}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-[11px] font-bold text-navy hover:border-royal hover:text-royal transition-colors"
          >
            View Details
          </Link>
          <Link
            href={`/quote?product=${encodeURIComponent(machine.name)}`}
            className="inline-flex items-center justify-center gap-1 rounded-lg bg-royal px-2.5 py-2 text-[11px] font-bold text-white hover:bg-navy transition-colors"
          >
            <span>Enquire</span>
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </article>
  );
}
