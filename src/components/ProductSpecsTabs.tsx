'use client';

import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import type { Machine } from '@/data/machines';

interface ProductSpecsTabsProps {
  machine: Machine;
}

const TABS = [
  { id: 'specs', label: 'Technical Specs' },
  { id: 'features', label: 'Features & Cooling' },
  { id: 'power', label: 'Power & Footprint' },
  { id: 'warranty', label: 'Warranty & Packing' },
] as const;

type TabId = (typeof TABS)[number]['id'];

export function ProductSpecsTabs({ machine }: ProductSpecsTabsProps) {
  const [activeTab, setActiveTab] = useState<TabId>('specs');

  const specRows = [
    ['Brand Name', 'UFS (Universal Fusing Systems)'],
    ['Model Name', machine.name],
    ['Series', machine.series],
    ['Pressure / Operation', machine.pressure],
    ['Cycle Capacity', machine.capacityCycle],
    ['Daily Capacity', machine.dailyCapacity],
    ['Fusing Plate / Card Size', machine.plateSize],
  ];

  const powerRows = [
    ['Power Supply Required', machine.powerSupply],
    ['Power Connection', machine.powerRating],
    ['Phase', machine.phase],
    ['Machine Weight', machine.weight],
    ['Cooling System', machine.cooling],
  ];

  const warrantyRows = [
    ['Manufacturing Warranty', machine.warranty],
    ['Setup & Calibration', 'Plug & Start (No Setting Required)'],
    ['Packing Quality', 'Zero-Damage Road Packaging (Extra Charges Apply)'],
    ['Technical Support', 'Online Technical Service Available'],
  ];

  return (
    <div className="space-y-4">
      <div
        role="tablist"
        aria-label="Product specification sections"
        className="flex flex-wrap gap-2 border-b border-slate-200 pb-3"
      >
        {TABS.map((tab) => {
          const isSelected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-lg px-4 py-2 text-xs font-bold transition-colors ${
                isSelected
                  ? 'bg-navy text-white'
                  : 'bg-surface text-slate-700 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Keep all panels crawlable in DOM; toggle visually with hidden */}
      <div role="tabpanel" hidden={activeTab !== 'specs'}>
        <div className="overflow-hidden rounded-2xl border border-slate-200">
          <table className="w-full text-sm">
            <tbody className="divide-y divide-slate-200">
              {specRows.map(([label, val]) => (
                <tr key={label} className="odd:bg-surface">
                  <th className="px-4 py-3 text-left font-semibold text-slate-600 w-2/5">
                    {label}
                  </th>
                  <td className="px-4 py-3 font-bold text-navy">{val}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div role="tabpanel" hidden={activeTab !== 'features'}>
        <div className="rounded-2xl border border-slate-200 bg-surface p-6 space-y-4">
          <h3 className="text-base font-bold text-navy">
            {machine.name} Engineering Highlights
          </h3>
          <ul className="grid grid-cols-1 gap-3 text-sm text-slate-700">
            {machine.features.map((feat) => (
              <li key={feat} className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-cyan shrink-0 mt-0.5" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div role="tabpanel" hidden={activeTab !== 'power'}>
        <div className="overflow-hidden rounded-2xl border border-slate-200">
          <table className="w-full text-sm">
            <tbody className="divide-y divide-slate-200">
              {powerRows.map(([label, val]) => (
                <tr key={label} className="odd:bg-surface">
                  <th className="px-4 py-3 text-left font-semibold text-slate-600 w-2/5">
                    {label}
                  </th>
                  <td className="px-4 py-3 font-bold text-navy">{val}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div role="tabpanel" hidden={activeTab !== 'warranty'}>
        <div className="overflow-hidden rounded-2xl border border-slate-200">
          <table className="w-full text-sm">
            <tbody className="divide-y divide-slate-200">
              {warrantyRows.map(([label, val]) => (
                <tr key={label} className="odd:bg-surface">
                  <th className="px-4 py-3 text-left font-semibold text-slate-600 w-2/5">
                    {label}
                  </th>
                  <td className="px-4 py-3 font-bold text-navy">{val}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
