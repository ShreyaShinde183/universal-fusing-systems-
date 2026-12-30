'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, GitCompare, X, SlidersHorizontal } from 'lucide-react';
import { MACHINES, type Machine } from '@/data/machines';
import { MachineCard } from '@/components/MachineCard';

interface ProductsFilterGridProps {
  initialCategory?: string;
}

export function ProductsFilterGrid({ initialCategory = 'all' }: ProductsFilterGridProps) {
  const [category, setCategory] = useState(initialCategory);
  const [phase, setPhase] = useState('all');
  const [search, setSearch] = useState('');
  const [compareSlugs, setCompareSlugs] = useState<string[]>([]);
  const [showCompare, setShowCompare] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return MACHINES.filter((m) => {
      const matchCat =
        category === 'all' ||
        (category === 'fusing' && m.category === 'fusing') ||
        (category === 'cutter' && m.category === 'cutter') ||
        (category === 'a5-a4' && m.series === 'A5 & A4 Series') ||
        (category === 'a3' && m.series === 'A3 Industrial Series');

      const matchPhase =
        phase === 'all' ||
        (phase === 'single' && m.phase === 'Single Phase') ||
        (phase === 'three' && m.phase === 'Three Phase');

      const matchSearch =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.shortDescription.toLowerCase().includes(q) ||
        m.dailyCapacity.toLowerCase().includes(q) ||
        m.powerRating.toLowerCase().includes(q);

      return matchCat && matchPhase && matchSearch;
    });
  }, [category, phase, search]);

  const compareMachines = useMemo(
    () =>
      compareSlugs
        .map((s) => MACHINES.find((m) => m.slug === s))
        .filter((m): m is Machine => Boolean(m)),
    [compareSlugs]
  );

  function toggleCompare(slug: string) {
    setCompareSlugs((prev) => {
      if (prev.includes(slug)) return prev.filter((s) => s !== slug);
      if (prev.length >= 3) return [...prev.slice(1), slug];
      return [...prev, slug];
    });
  }

  const tabs = [
    { id: 'all', label: 'All Models (12)' },
    { id: 'fusing', label: 'PVC Fusing Machines (11)' },
    { id: 'a5-a4', label: 'A5 & A4 Series (6)' },
    { id: 'a3', label: 'A3 Industrial Series (5)' },
    { id: 'cutter', label: 'ID Card Cutters (1)' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Sidebar Filter Panel */}
      <aside className="lg:col-span-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2 font-bold text-navy text-sm">
            <SlidersHorizontal className="h-4 w-4 text-royal" />
            <span>Filter Machinery</span>
          </div>
          {(category !== 'all' || phase !== 'all' || search) && (
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setPhase('all');
                setSearch('');
              }}
              className="text-xs font-semibold text-royal hover:underline"
            >
              Reset
            </button>
          )}
        </div>

        <div>
          <label htmlFor="sidebar-search" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
            Search Models
          </label>
          <div className="relative">
            <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              id="sidebar-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="e.g. A3, 6.0 kW..."
              className="w-full rounded-lg border border-slate-300 pl-9 pr-3 py-2 text-sm text-navy focus:border-royal focus:outline-none"
            />
          </div>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
            Machine Series
          </p>
          <div className="flex flex-col gap-1.5">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategory(tab.id)}
                className={`w-full text-left rounded-lg px-3 py-2 text-xs font-bold transition-colors ${
                  category === tab.id
                    ? 'bg-navy text-white'
                    : 'bg-surface text-slate-700 hover:bg-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="sidebar-phase" className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
            Power Supply Phase
          </label>
          <select
            id="sidebar-phase"
            value={phase}
            onChange={(e) => setPhase(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-navy focus:border-royal focus:outline-none"
          >
            <option value="all">All Power Phases</option>
            <option value="single">Single Phase (220V / 230V)</option>
            <option value="three">Three Phase (415V)</option>
          </select>
        </div>
      </aside>

      {/* Main Listings Column */}
      <div className="lg:col-span-9 space-y-6">
        {compareMachines.length > 0 && (
          <div className="rounded-2xl border border-cyan/40 bg-white p-4 shadow-sm flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 font-bold text-navy">
                <GitCompare className="h-4 w-4 text-royal" />
                <span>Comparing ({compareMachines.length}/3):</span>
              </span>
              {compareMachines.map((m) => (
                <button
                  key={m.slug}
                  type="button"
                  onClick={() => toggleCompare(m.slug)}
                  className="inline-flex items-center gap-1 rounded-full bg-surface border border-slate-200 px-3 py-1 font-semibold text-navy hover:border-rose-300"
                >
                  <span>{m.name}</span>
                  <X className="h-3 w-3" />
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCompareSlugs([])}
                className="text-xs font-semibold text-slate-500 hover:text-navy"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => setShowCompare((s) => !s)}
                className="rounded-lg bg-royal px-4 py-2 text-xs font-bold text-white hover:bg-navy transition-colors"
              >
                {showCompare ? 'Hide Comparison' : 'Compare Side-by-Side'}
              </button>
            </div>
          </div>
        )}

        {showCompare && compareMachines.length > 0 && (
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-md overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="py-3 pr-4 text-xs uppercase tracking-wider text-slate-500">
                    Specification
                  </th>
                  {compareMachines.map((m) => (
                    <th key={m.slug} className="py-3 px-4 font-extrabold text-navy">
                      <Link href={`/products/${m.slug}`} className="hover:text-royal">
                        {m.name}
                      </Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  ['Daily Output', (m: Machine) => m.dailyCapacity],
                  ['Cycle Capacity', (m: Machine) => m.capacityCycle],
                  ['Plate / Card Size', (m: Machine) => m.plateSize],
                  ['Power Supply', (m: Machine) => m.powerSupply],
                  ['Power Rating', (m: Machine) => m.powerRating],
                  ['Cooling', (m: Machine) => m.cooling],
                  ['Weight', (m: Machine) => m.weight],
                  ['Warranty', (m: Machine) => m.warranty.split(' &')[0]],
                ].map(([label, getter]) => (
                  <tr key={label as string}>
                    <td className="py-2.5 pr-4 font-semibold text-slate-600">{label as string}</td>
                    {compareMachines.map((m) => (
                      <td key={m.slug} className="py-2.5 px-4 font-bold text-navy">
                        {(getter as (m: Machine) => string)(m)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {filtered.map((machine) => {
              const isSelected = compareSlugs.includes(machine.slug);
              return (
                <div key={machine.slug} className="flex flex-col gap-1.5">
                  <MachineCard machine={machine} />
                  <button
                    type="button"
                    onClick={() => toggleCompare(machine.slug)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      isSelected
                        ? 'border-royal bg-royal/10 text-royal'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    {isSelected ? '✓ Added to Compare' : '+ Add to Compare'}
                  </button>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-slate-600">
            No machines match your current filter. Try clearing the search box or resetting filters.
          </div>
        )}
      </div>
    </div>
  );
}
