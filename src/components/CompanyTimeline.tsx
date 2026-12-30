const MILESTONES = [
  {
    year: '2010',
    title: 'Established in Pune, Maharashtra',
    description:
      'Universal Fusing Systems (UFS) was founded in 2010 under the leadership of Mrs. Shravani Pawar to manufacture reliable PVC ID card machinery in India.',
  },
  {
    year: 'A5 & A4 Series',
    title: 'Single-Phase & Multi-Tray Fusing Lineup',
    description:
      'Expanded from compact 82 kg A5 tabletop units (1,000 cards/day) to A4 1–5 tray systems supporting up to 15,000 cards/day with air and water cooling.',
  },
  {
    year: 'A3 & Cutters',
    title: '50,000 Cards/Day Industrial Scale & 5-Year Cutter Warranty',
    description:
      'Engineered 330mm × 485mm A3 multi-tray hydraulic automatic fusers (up to 50,000 cards/day) alongside 1,000 cards/hr automatic motorized ID card cutters.',
  },
  {
    year: 'Today',
    title: 'Pan-India & Export Supply with Online Service',
    description:
      'Serving wholesalers, print bureaus, schools, and corporates with Plug & Start calibration, zero-damage road packaging, and online technical support.',
  },
];

export function CompanyTimeline() {
  return (
    <section className="py-16 bg-white border-t border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-bold uppercase tracking-widest text-cyan">
            Our Journey
          </p>
          <h2 className="mt-2 text-2xl sm:text-4xl font-extrabold text-navy tracking-tight">
            Manufacturing Timeline Since 2010
          </h2>
        </div>

        <ol className="relative border-l-2 border-royal/25 ml-3 sm:ml-4 space-y-8">
          {MILESTONES.map((item) => (
            <li key={item.year} className="relative pl-8">
              <span
                aria-hidden="true"
                className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full border-2 border-white bg-royal ring-4 ring-royal/15"
              />
              <div className="rounded-2xl border border-slate-200 bg-surface p-5 sm:p-6">
                <span className="inline-block rounded-full bg-royal/10 px-3 py-0.5 text-xs font-extrabold uppercase tracking-wider text-royal">
                  {item.year}
                </span>
                <h3 className="mt-2 text-lg font-bold text-navy">{item.title}</h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
