export type MachineCategory = 'fusing' | 'cutter';
export type MachineSeries = 'A5 & A4 Series' | 'A3 Industrial Series' | 'Card Cutters';

export interface Machine {
  slug: string;
  name: string;
  shortName: string;
  category: MachineCategory;
  series: MachineSeries;
  shortDescription: string;
  seoTitle: string;
  seoDescription: string;
  altText: string;
  extendedOverview: string;
  capacityCycle: string;
  dailyCapacity: string;
  plateSize: string;
  powerSupply: string;
  powerRating: string;
  phase: 'Single Phase' | 'Three Phase';
  pressure: string;
  cooling: string;
  weight: string;
  warranty: string;
  features: string[];
  images: string[];
  verificationNote?: string;
}

export const MACHINES: Machine[] = [
  {
    slug: 'ufs-a5',
    name: 'UFS A5',
    shortName: 'A5',
    category: 'fusing',
    series: 'A5 & A4 Series',
    shortDescription:
      'Compact heavy-duty single-phase PVC ID card fusing machine for startups, schools, and small print bureaus.',
    seoTitle: 'UFS A5 PVC ID Card Fusing Machine | 1,000 Cards/Day | UFS Pune',
    seoDescription:
      'UFS A5 PVC card fusing machine with 105mm x 300mm glossy/matte plates, 50 cards per half hour capacity, 0.8 KW single-phase power, 82 kg weight, and 2-year warranty.',
    altText: 'UFS A5 PVC ID Card Fusing Machine with hydraulic pressure gauge and cooling lines',
    extendedOverview:
      'The UFS A5 is engineered for institutions, print shops, and new ID card businesses needing reliable PVC lamination in a compact 82 kg footprint. Operating on a standard 230V 15A single-phase 0.8 KW supply, it delivers 100 to 200 Bar hydraulic pressure with dual air and water cooling to fuse 50 cards per 30-minute cycle.',
    capacityCycle: '50 cards per half hour',
    dailyCapacity: '1,000 cards / day',
    plateSize: '105mm × 300mm (Glossy / Matte)',
    powerSupply: '230V, 15 Amp',
    powerRating: '0.8 KW (Single Phase)',
    phase: 'Single Phase',
    pressure: '100 to 200 Bar Hydraulic',
    cooling: 'Air with Water Cooling',
    weight: '82 KG',
    warranty: '2 Years Manufacturing Warranty & Online Service',
    features: [
      'Plug & Start operation — no setting required',
      'Dual air with water cooling for fast cycle turnaround',
      'Glossy and matte fusing plate finish support',
      'Heavy-duty hydraulic pressure gauge & safety alarm',
    ],
    images: ['/images/machine-a5-a4.webp'],
  },
  {
    slug: 'ufs-a4',
    name: 'UFS A4',
    shortName: 'A4 (100 Cards)',
    category: 'fusing',
    series: 'A5 & A4 Series',
    shortDescription:
      'Standard A4 single-tray hydraulic PVC card fusing machine balancing compact footprint with 3,000 cards/day output.',
    seoTitle: 'UFS A4 PVC ID Card Fusing Machine | 3,000 Cards/Day | UFS India',
    seoDescription:
      'UFS A4 ID card fusing machine featuring 220mm x 330mm fusing plates, 150 cards per half hour output, 2.4 KW single-phase power, 130 kg build, and 2-year warranty.',
    altText: 'UFS A4 PVC ID Card Fusing Machine 220mm x 330mm single-phase hydraulic press',
    extendedOverview:
      'Built around full A4-format 220mm × 330mm glossy and matte plates, the UFS A4 scales daily production to 3,000 cards per day while staying compatible with 230V 15A single-phase commercial power (2.4 KW). Its 130 kg heavy-duty chassis combines 100–200 Bar hydraulic pressure with air and water cooling.',
    capacityCycle: '150 cards per half hour',
    dailyCapacity: '3,000 cards / day',
    plateSize: '220mm × 330mm (Glossy / Matte)',
    powerSupply: '230V, 15 Amp',
    powerRating: '2.4 KW (Single Phase)',
    phase: 'Single Phase',
    pressure: '100 to 200 Bar Hydraulic',
    cooling: 'Air with Water Cooling',
    weight: '130 KG',
    warranty: '2 Years Manufacturing Warranty & Online Service',
    features: [
      'Full A4 (220mm × 330mm) glossy/matte fusing plates',
      'Single-phase 230V operation for commercial offices',
      'Plug & Start calibration with zero manual setup',
      'Air with water cooling system',
    ],
    images: ['/images/machine-a5-a4.webp'],
    verificationNote:
      'Catalogue titles this model "A4 (100 CARDS)" while listing capacity as 150 cards per half hour; product photo is shared with UFS A5.',
  },
  {
    slug: 'ufs-a4-double-tray',
    name: 'UFS A4 Double Tray',
    shortName: 'A4 Double Tray',
    category: 'fusing',
    series: 'A5 & A4 Series',
    shortDescription:
      'High-efficiency dual-tray A4 fusing machine available in manual hydraulic and automatic pressure configurations.',
    seoTitle: 'UFS A4 Double Tray ID Card Fusing Machine | 6,000 Cards/Day',
    seoDescription:
      'Double tray A4 PVC ID card fusing machine with 300 cards per half hour capacity, 220mm x 330mm plates, 3.0 KW single-phase power, 285 kg weight, and 2-year warranty.',
    altText: 'UFS A4 Double Tray Hydraulic PVC ID Card Fusing Machine cabinet',
    extendedOverview:
      'The UFS A4 Double Tray doubles A4 fusing throughput to 300 cards per half hour (6,000 cards/day) without requiring three-phase industrial wiring. Running on 230V 15A (3.0 KW), it is offered in both Manual Hydraulic (100–200 Bar) and Hydraulic Automatic Pressure configurations in a 285 kg caster-mounted cabinet.',
    capacityCycle: '300 cards per half hour',
    dailyCapacity: '6,000 cards / day',
    plateSize: '220mm × 330mm (Glossy / Matte)',
    powerSupply: '230V, 15 Amp',
    powerRating: '3.0 KW (Single Phase)',
    phase: 'Single Phase',
    pressure: '100 to 200 Bar (Manual / Automatic options)',
    cooling: 'Air with Water Cooling',
    weight: '285 KG',
    warranty: '2 Years Manufacturing Warranty & Online Service',
    features: [
      'Double tray chamber doubles batch throughput on single-phase power',
      'Available in Manual Lever and Automatic Hydraulic Pressure variants',
      'Heavy-duty caster-mounted cabinet',
      'Plug & Start operation with air + water cooling',
    ],
    images: ['/images/machine-a4-double-auto.webp', '/images/machine-a4-double-manual.webp'],
    verificationNote:
      'Catalogue includes two distinct cabinet designs under "A4 DOUBLE TRAY" (Manual 100–200 Bar and Automatic Pressure 100–200 Bar).',
  },
  {
    slug: 'ufs-a4-three-tray',
    name: 'UFS A4 Three Tray',
    shortName: 'A4 Three Tray',
    category: 'fusing',
    series: 'A5 & A4 Series',
    shortDescription:
      'Three-phase automatic hydraulic A4 fusing system built for mid-to-high volume ID card production houses.',
    seoTitle: 'UFS A4 Three Tray PVC Card Fusing Machine | 9,000 Cards/Day',
    seoDescription:
      'Three-tray automatic hydraulic A4 ID card fusing machine producing 450 cards per half hour (9,000/day). 415V 3-phase 4.8 KW, 400 kg heavy-duty build, 2-year warranty.',
    altText: 'UFS A4 Three Tray Automatic Hydraulic PVC ID Card Fusing Machine',
    extendedOverview:
      'Designed for growing commercial ID card bureaus, the UFS A4 Three Tray moves to a 415V 40A three-phase (4.8 KW / 6 HP) platform with hydraulic automatic pressure. Its three A4 chambers process 450 cards per half hour—up to 9,000 cards daily—with air and water cooling.',
    capacityCycle: '450 cards per half hour',
    dailyCapacity: '9,000 cards / day',
    plateSize: '220mm × 330mm (Glossy / Matte)',
    powerSupply: '415V, 40 Amp, 6 HP',
    powerRating: '4.8 KW (Three Phase)',
    phase: 'Three Phase',
    pressure: 'Hydraulic Automatic Pressure',
    cooling: 'Air with Water Cooling',
    weight: '400 KG',
    warranty: '2 Years Manufacturing Warranty & Online Service',
    features: [
      'Three independent A4 fusing trays for continuous batch output',
      'Automated hydraulic pressure regulation',
      'Three-phase 415V industrial power architecture',
      'Plug & Start operation with dual cooling',
    ],
    images: ['/images/machine-a4-three-tray.webp'],
  },
  {
    slug: 'ufs-a4-four-tray',
    name: 'UFS A4 Four Tray',
    shortName: 'A4 Four Tray',
    category: 'fusing',
    series: 'A5 & A4 Series',
    shortDescription:
      'Four-tray automatic hydraulic A4 machine engineered for large institutional and commercial card printing.',
    seoTitle: 'UFS A4 Four Tray ID Card Fusing Machine | 12,000 Cards/Day',
    seoDescription:
      'UFS A4 Four Tray automatic hydraulic PVC card fuser with 600 cards/30 min output, 220mm x 330mm plates, 6.0 KW three-phase power, 620 kg frame, and 2-year warranty.',
    altText: 'UFS A4 Four Tray Industrial PVC ID Card Fusing Machine',
    extendedOverview:
      'The UFS A4 Four Tray delivers 600 cards per half hour (12,000 cards/day) on 220mm × 330mm plates. Powered by a 415V 63A three-phase 6.0 KW system inside a 620 kg reinforced steel cabinet, it provides consistent automated hydraulic lamination for high-volume institutional orders.',
    capacityCycle: '600 cards per half hour',
    dailyCapacity: '12,000 cards / day',
    plateSize: '220mm × 330mm (Glossy / Matte)',
    powerSupply: '415V, 63 Amp, 7 HP',
    powerRating: '6.0 KW (Three Phase)',
    phase: 'Three Phase',
    pressure: 'Hydraulic Automatic Pressure',
    cooling: 'Air with Water Cooling',
    weight: '620 KG',
    warranty: '2 Years Manufacturing Warranty & Online Service',
    features: [
      'Four-tray A4 heating & cooling chamber',
      'Automatic hydraulic pressure control',
      'Heavy-duty 620 kg industrial frame on lockable casters',
      'Plug & Start with air and water cooling',
    ],
    images: ['/images/machine-a4-three-tray.webp'],
    verificationNote:
      'Catalogue uses the same 3-tray cabinet photograph for A4 Three Tray, Four Tray, and Five Tray models.',
  },
  {
    slug: 'ufs-a4-five-tray',
    name: 'UFS A4 Five Tray',
    shortName: 'A4 Five Tray',
    category: 'fusing',
    series: 'A5 & A4 Series',
    shortDescription:
      'Maximum-capacity A4 five-tray automatic hydraulic fuser delivering up to 15,000 cards per day.',
    seoTitle: 'UFS A4 Five Tray PVC ID Card Fusing Machine | 15,000 Cards/Day',
    seoDescription:
      'UFS A4 Five Tray multi-tray PVC card fusing machine producing 750 cards per half hour (15,000/day). 7.2 KW three-phase power, 700 kg weight, 2-year warranty.',
    altText: 'UFS A4 Five Tray Multi-Tray PVC ID Card Fusing Machine',
    extendedOverview:
      'As the highest-output model in the A4 series, the UFS A4 Five Tray fuses 750 cards per half hour—reaching 15,000 cards per day on 220mm × 330mm glossy or matte plates. Its 700 kg industrial frame runs on 415V 63A three-phase power (7.2 KW) with automatic hydraulic pressure.',
    capacityCycle: '750 cards per half hour',
    dailyCapacity: '15,000 cards / day',
    plateSize: '220mm × 330mm (Glossy / Matte)',
    powerSupply: '415V, 63 Amp, 7 HP',
    powerRating: '7.2 KW (Three Phase)',
    phase: 'Three Phase',
    pressure: 'Hydraulic Automatic Pressure',
    cooling: 'Air with Water Cooling',
    weight: '700 KG',
    warranty: '2 Years Manufacturing Warranty & Online Service',
    features: [
      'Five-tray A4 high-output production chamber',
      'Hydraulic automatic pressure control',
      'Air with water cooling for sustained shift operation',
      'Plug & Start setup',
    ],
    images: ['/images/machine-a4-three-tray.webp'],
    verificationNote:
      'Catalogue lists 7.20 KW alongside 7 HP and shares the 3-tray cabinet photo; confirm exact motor HP if required.',
  },
  {
    slug: 'ufs-a3',
    name: 'UFS A3',
    shortName: 'A3',
    category: 'fusing',
    series: 'A3 Industrial Series',
    shortDescription:
      'Entry industrial A3-format automatic hydraulic fusing machine with large 330mm × 485mm plates.',
    seoTitle: 'UFS A3 PVC ID Card Fusing Machine | 10,000 Cards/Day | Pune',
    seoDescription:
      'UFS A3 automatic hydraulic PVC card fusing machine with 330mm x 485mm fusing plates, 500 cards/30 min capacity (10,000/day), 4.0 KW 3-phase power, and 680 kg chassis.',
    altText: 'UFS A3 Industrial PVC ID Card Fusing Machine 330mm x 485mm',
    extendedOverview:
      'The UFS A3 steps up to large 330mm × 485mm glossy/matte fusing plates, producing 500 cards per half hour (10,000 cards/day) in a single A3 chamber. Built on a 680 kg three-phase (415V 63A, 4.0 KW) frame, it is ideal for print houses transitioning from A4 sheets to A3 production.',
    capacityCycle: '500 cards per half hour',
    dailyCapacity: '10,000 cards / day',
    plateSize: '330mm × 485mm (Glossy / Matte)',
    powerSupply: '415V, 63 Amp, 7 HP',
    powerRating: '4.0 KW (Three Phase)',
    phase: 'Three Phase',
    pressure: 'Hydraulic Automatic Pressure',
    cooling: 'Air with Water Cooling',
    weight: '680 KG',
    warranty: '2 Years Manufacturing Warranty & Online Service',
    features: [
      'Large A3 (330mm × 485mm) glossy/matte fusing plates',
      'Automatic hydraulic pressure control',
      'Heavy-duty 680 kg industrial chassis',
      'Air with water cooling system',
    ],
    images: ['/images/machine-a3-single.webp'],
  },
  {
    slug: 'ufs-a3-double-tray',
    name: 'UFS A3 Double Tray',
    shortName: 'A3 Double Tray',
    category: 'fusing',
    series: 'A3 Industrial Series',
    shortDescription:
      'Dual-tray A3 industrial fusing machine producing 20,000 cards/day, available in automatic and manual pressure models.',
    seoTitle: 'UFS A3 Double Tray PVC Card Fusing Machine | 20,000 Cards/Day',
    seoDescription:
      'UFS A3 Double Tray industrial PVC ID card fusing machine with 1,000 cards per half hour capacity, 330mm x 485mm plates, 6.0 KW 3-phase power, and 940 kg weight.',
    altText: 'UFS A3 Double Tray Hydraulic Automatic and Manual PVC Card Fusing Machine',
    extendedOverview:
      'Delivering 1,000 cards per half hour (20,000 cards/day) on 330mm × 485mm plates, the UFS A3 Double Tray is available in both Hydraulic Automatic Pressure and Manual 100–200 Bar lever configurations. Its 940 kg three-phase (415V 63A, 6.0 KW) frame includes multi-zone temperature controllers and air-plus-water cooling.',
    capacityCycle: '1,000 cards per half hour',
    dailyCapacity: '20,000 cards / day',
    plateSize: '330mm × 485mm (Glossy / Matte)',
    powerSupply: '415V, 63 Amp, 7 HP',
    powerRating: '6.0 KW (Three Phase)',
    phase: 'Three Phase',
    pressure: 'Hydraulic Automatic / 100–200 Bar Manual options',
    cooling: 'Air with Water Cooling',
    weight: '940 KG',
    warranty: '2 Years Manufacturing Warranty & Online Service',
    features: [
      'Dual A3 trays for 1,000 cards per half-hour cycle',
      'Available in Automatic Digital Controller and Manual Hydraulic Lever variants',
      'Multi-zone temperature controllers (T-1, T-2, T-3)',
      'Emergency stop and heavy-duty caster base',
    ],
    images: ['/images/machine-a3-double-auto.webp', '/images/machine-a3-double-manual.webp'],
    verificationNote:
      'Available in both Hydraulic Automatic Pressure and Manual 100–200 Bar lever configurations.',
  },
  {
    slug: 'ufs-a3-three-tray',
    name: 'UFS A3 Three Tray',
    shortName: 'A3 Three Tray',
    category: 'fusing',
    series: 'A3 Industrial Series',
    shortDescription:
      'Three-tray A3 industrial fusing system built for regional smart card and enterprise ID bureaus.',
    seoTitle: 'UFS A3 Three Tray ID Card Fusing Machine | 30,000 Cards/Day',
    seoDescription:
      'UFS A3 Three Tray PVC card fusing machine producing 1,500 cards per half hour (30,000/day). 330mm x 485mm plates, 8.0 KW 3-phase power, 1,200 kg industrial build.',
    altText: 'UFS A3 Three Tray Automatic Hydraulic PVC Card Fusing Machine',
    extendedOverview:
      'The UFS A3 Three Tray scales industrial card manufacturing to 1,500 cards per half hour (30,000 cards/day). Equipped with three A3 trays (330mm × 485mm), independent digital temperature controllers, automatic hydraulic pressure, and a 1,200 kg 8.0 KW three-phase chassis.',
    capacityCycle: '1,500 cards per half hour',
    dailyCapacity: '30,000 cards / day',
    plateSize: '330mm × 485mm (Glossy / Matte)',
    powerSupply: '415V, 63 Amp, 7 HP',
    powerRating: '8.0 KW (Three Phase)',
    phase: 'Three Phase',
    pressure: 'Hydraulic Automatic Pressure',
    cooling: 'Air with Water Cooling',
    weight: '1,200 KG',
    warranty: '2 Years Manufacturing Warranty & Online Service',
    features: [
      'Three A3 trays with independent temperature display controllers',
      'Automatic hydraulic pressure (50–200 Bar gauge)',
      'Air with water cooling for rapid turnaround',
      '1,200 kg heavy-duty industrial frame',
    ],
    images: ['/images/machine-a3-three-tray.webp'],
  },
  {
    slug: 'ufs-a3-four-tray',
    name: 'UFS A3 Four Tray',
    shortName: 'A3 Four Tray',
    category: 'fusing',
    series: 'A3 Industrial Series',
    shortDescription:
      'High-volume four-tray A3 hydraulic fuser engineered for 40,000 cards/day factory production.',
    seoTitle: 'UFS A3 Four Tray PVC Card Fusing Machine | 40,000 Cards/Day',
    seoDescription:
      'UFS A3 Four Tray industrial PVC card fuser with 2,000 cards/30 min capacity (40,000/day), 330mm x 485mm plates, 10.0 KW 3-phase power, 1,580 kg weight, and 2-year warranty.',
    altText: 'UFS A3 Four Tray Heavy-Duty PVC Card Fusing Machine',
    extendedOverview:
      'Engineered for large-scale card factories, the UFS A3 Four Tray processes 2,000 cards per half hour (40,000 cards/day) across four 330mm × 485mm A3 chambers. Its 1,580 kg steel cabinet runs on 415V 63A three-phase 10.0 KW power with automatic hydraulic pressure and dual cooling.',
    capacityCycle: '2,000 cards per half hour',
    dailyCapacity: '40,000 cards / day',
    plateSize: '330mm × 485mm (Glossy / Matte)',
    powerSupply: '415V, 63 Amp, 7 HP',
    powerRating: '10.0 KW (Three Phase)',
    phase: 'Three Phase',
    pressure: 'Hydraulic Automatic Pressure',
    cooling: 'Air with Water Cooling',
    weight: '1,580 KG',
    warranty: '2 Years Manufacturing Warranty & Online Service',
    features: [
      'Four A3 trays producing 2,000 cards per 30-minute cycle',
      'Automatic hydraulic pressure system',
      '1,580 kg reinforced steel cabinet',
      'Plug & Start operation with online service support',
    ],
    images: ['/images/machine-a3-four-tray.webp'],
    verificationNote: 'Catalogue lists 10.0 KW with 7 HP; verify motor HP rating at order confirmation.',
  },
  {
    slug: 'ufs-a3-five-tray',
    name: 'UFS A3 Five Tray',
    shortName: 'A3 Five Tray',
    category: 'fusing',
    series: 'A3 Industrial Series',
    shortDescription:
      'Flagship 5-tray A3 industrial fusing powerhouse delivering up to 50,000 PVC ID cards per day.',
    seoTitle: 'UFS A3 Five Tray PVC ID Card Fusing Machine | 50,000 Cards/Day',
    seoDescription:
      'Flagship UFS A3 Five Tray PVC card fusing machine producing 2,500 cards/30 min (50,000/day). 330mm x 485mm plates, 12.0 KW 20 HP 3-phase power, 2,800 kg frame.',
    altText: 'UFS A3 Five Tray Flagship 50000 Cards Per Day PVC ID Card Fusing Machine',
    extendedOverview:
      'The flagship UFS A3 Five Tray is built for maximum industrial throughput—fusing 2,500 cards per half hour and up to 50,000 cards per day across five A3 trays (330mm × 485mm). Driven by a 415V 63A 20 HP (12.0 KW) three-phase hydraulic system inside a 2,800 kg frame, it handles continuous enterprise and government-scale production.',
    capacityCycle: '2,500 cards per half hour',
    dailyCapacity: '50,000 cards / day',
    plateSize: '330mm × 485mm (Glossy / Matte)',
    powerSupply: '415V, 63 Amp, 20 HP',
    powerRating: '12.0 KW (Three Phase)',
    phase: 'Three Phase',
    pressure: 'Hydraulic Automatic Pressure',
    cooling: 'Air with Water Cooling',
    weight: '2,800 KG',
    warranty: '2 Years Manufacturing Warranty & Online Service',
    features: [
      'Flagship 5-tray A3 chamber for 50,000 cards/day capacity',
      '20 HP three-phase industrial hydraulic power pack',
      'Air with water cooling for continuous heavy-duty shifts',
      '2,800 kg ultra-heavy-duty frame',
    ],
    images: ['/images/machine-a3-five-tray.webp'],
  },
  {
    slug: 'automatic-id-card-cutter',
    name: 'Automatic ID Card Cutter',
    shortName: 'ID Card Cutter',
    category: 'cutter',
    series: 'Card Cutters',
    shortDescription:
      'Single-card automatic motorized PVC ID card die cutter for crisp 54mm × 85mm CR80 cards.',
    seoTitle: 'Automatic Motorized ID Card Cutter Machine | 1,000 Cards/Hr | UFS',
    seoDescription:
      'UFS Automatic Motorized PVC ID Card Cutter punching 1,000 cards per hour at 54mm x 85mm (0.3–0.8mm thickness). 220V single phase, 25 kg, 5-year manufacturing warranty.',
    altText: 'UFS Automatic Motorized PVC ID Card Die Cutter Machine 54mm x 85mm',
    extendedOverview:
      'The UFS Automatic ID Card Cutter pairs seamlessly with any A5, A4, or A3 fusing machine. Its motorized single-card die punch cuts standard 54mm × 85mm cards (0.3mm to 0.8mm thickness) at up to 1,000 cards per hour on a 220V 5A single-phase socket, backed by a 5-year manufacturing warranty.',
    capacityCycle: '1,000 cards per hour',
    dailyCapacity: '1,000 cards / hour continuous',
    plateSize: '54mm × 85mm (0.3–0.8mm thickness)',
    powerSupply: '220V, 5 Amp',
    powerRating: '220V Single Phase (5 Amp)',
    phase: 'Single Phase',
    pressure: 'Automatic Motorized Die Punch',
    cooling: 'Air Cooled',
    weight: '25 KG',
    warranty: '5 Years Manufacturing Warranty & Online Service',
    features: [
      'Clean burr-free 54mm × 85mm standard ID card punching',
      'Supports 0.3mm to 0.8mm PVC & smart card thickness',
      'Compact 25 kg tabletop footprint with 5-year warranty',
      'Plug & Start operation on standard 220V 5A socket',
    ],
    images: ['/images/machine-id-cutter.webp'],
  },
];

export function getMachineBySlug(slug: string): Machine | undefined {
  return MACHINES.find((m) => m.slug === slug);
}
