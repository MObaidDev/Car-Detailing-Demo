export type VehicleSizeId = 'sedan' | 'suv' | 'luxury';

export interface VehicleSizeOption {
  id: VehicleSizeId;
  label: string;
  shortLabel: string;
  examples: string;
  multiplier: number;
  durationOffsetHours: number;
}

export interface ServiceDiscipline {
  id: string;
  index: string;
  title: string;
  outcome: string;
  summary: string;
  image: string;
  imageAlt: string;
  specs: string[];
  startingPricePkr: number;
}

export interface PackageTier {
  id: string;
  name: string;
  summary: string;
  basePricePkr: number;
  baseDurationDays: string;
  featured?: boolean;
  deliverables: string[];
}

export interface AddOnOption {
  id: string;
  label: string;
  pricePkr: number;
}

export interface ComparisonPreset {
  id: string;
  label: string;
  shortLabel: string;
  afterImage: string;
  imageAlt: string;
  beforeCaption: string;
  afterCaption: string;
  defectMode: 'swirls' | 'interior' | 'hydrophobic';
  inspectionMetric: string;
}

export interface StudioConfig {
  businessName: string;
  sectorAddress: string;
  city: string;
  phoneDisplay: string;
  whatsappNumber: string;
  email: string;
  hours: string;
  googleRating: string;
  reviewCount: string;
  heroImage: string;
  locationImage: string;
  disciplines: ServiceDiscipline[];
  packages: PackageTier[];
  addOns: AddOnOption[];
  vehicleSizes: VehicleSizeOption[];
  comparisons: ComparisonPreset[];
}

export const DEFAULT_STUDIO_CONFIG: StudioConfig = {
  businessName: 'Atelier Detailing',
  sectorAddress: '123 ABC Street',
  city: 'Islamabad',
  phoneDisplay: '+1234567',
  whatsappNumber: '1234567',
  email: 'estimates@atelierdemo.pk',
  hours: 'Mon – Sat · 10:00 AM – 8:00 PM',
  googleRating: '4.9',
  reviewCount: '184',
  heroImage: '/src/assets/images/hero_detailing_bay_1797504370445.jpg',
  locationImage: '/src/assets/images/studio_location_bay_1797504373124.jpg',
  disciplines: [
    {
      id: 'paint-correction',
      index: '01',
      title: 'Multi-Stage Paint Correction',
      outcome: 'Mirror clarity without holograms',
      summary:
        'Ultrasonic clearcoat mapping paired with calibrated dual-action levelling to erase wash swirls, acid rain etching, and buffer trails.',
      image: '/src/assets/images/craft_paint_correction_1797504370778.jpg',
      imageAlt: 'Technician polishing dark metallic hood under linear studio inspection lighting',
      specs: ['Up to 98% defect removal', 'Micron depth log', '2–3 days bay time'],
      startingPricePkr: 28000,
    },
    {
      id: 'self-healing-ppf',
      index: '02',
      title: 'Self-Healing Paint Protection Film',
      outcome: 'Invisible armor against stone chips',
      summary:
        'Optically clear 8.5 mil aliphatic TPU film digitally plotter-cut for your chassis, with tucked edges that disappear into body lines.',
      image: '/src/assets/images/after_gloss_showcase_1797504372089.jpg',
      imageAlt: 'Mirror-gloss black fender protected with wrapped paint protection film',
      specs: ['8.5 mil optical TPU', 'Heat-activated recovery', '10-year warranty'],
      startingPricePkr: 95000,
    },
    {
      id: 'ceramic-matrix',
      index: '03',
      title: '9H Ceramic Surface Matrix',
      outcome: 'Deep wet gloss & effortless washing',
      summary:
        'Infrared-cured SiO2 ceramic layers engineered for heavy dust and UV exposure, delivering intense hydrophobic beading and chemical defense.',
      image: '/src/assets/images/craft_ppf_ceramic_1797504371072.jpg',
      imageAlt: 'Uniform water droplets beading tightly across dark ceramic-coated fender',
      specs: ['115° contact angle', 'pH 2–12 resistance', '3–5 year protection'],
      startingPricePkr: 35000,
    },
    {
      id: 'interior-restoration',
      index: '04',
      title: 'Deep Interior & Leather Restoration',
      outcome: 'Factory matte finish, zero grease',
      summary:
        'Dry-vapor crevice extraction, Alcantara pile revival, and matte pH-neutral leather protection that restores natural OEM texture.',
      image: '/src/assets/images/craft_interior_cabin_1797504371174.jpg',
      imageAlt: 'Restored matte Nappa leather seat and stitched Alcantara steering wheel',
      specs: ['Matte OEM finish', '160°C dry-vapor clean', 'UV dye shield'],
      startingPricePkr: 16000,
    },
  ],
  vehicleSizes: [
    {
      id: 'sedan',
      label: 'Sedan / Hatch',
      shortLabel: 'Sedan',
      examples: 'Civic, Grande, 3 Series, A5',
      multiplier: 1,
      durationOffsetHours: 0,
    },
    {
      id: 'suv',
      label: 'SUV / Crossover',
      shortLabel: 'SUV',
      examples: 'Sportage, Fortuner, Macan, X5',
      multiplier: 1.25,
      durationOffsetHours: 4,
    },
    {
      id: 'luxury',
      label: 'Luxury / 4x4',
      shortLabel: '4x4 / Lux',
      examples: 'Land Cruiser, Defender, Range Rover, S-Class',
      multiplier: 1.45,
      durationOffsetHours: 8,
    },
  ],
  packages: [
    {
      id: 'refresh-maintain',
      name: 'Refresh & Maintain',
      summary:
        'Decontamination wash, single-stage gloss enhancement, and deep cabin reset for daily-driven vehicles.',
      basePricePkr: 18000,
      baseDurationDays: '1 Day',
      deliverables: [
        'Two-bucket pH-neutral snow foam & iron decontamination',
        'Clay bar preparation & 1-stage gloss polish',
        '6-month SiO2 hydrophobic paint & wheel sealant',
        'Steam extraction & matte leather conditioning',
      ],
    },
    {
      id: 'correction-ceramic',
      name: 'Correction & Ceramic',
      summary:
        'Multi-stage clearcoat correction followed by an infrared-cured 9H ceramic matrix across paint, trim, and glass.',
      basePricePkr: 45000,
      baseDurationDays: '2–3 Days',
      featured: true,
      deliverables: [
        'Digital paint depth reading & 2-stage swirl correction',
        'Infrared-cured 9H ceramic coating (3-year durability)',
        'Wheel faces, brake calipers & exterior trim coated',
        'Full hydrophobic windshield treatment & cabin detail',
      ],
    },
    {
      id: 'showroom-ppf',
      name: 'Full Showroom & PPF',
      summary:
        'Complete multi-stage paint correction paired with front-end or full-body 8.5 mil self-healing PPF and ceramic topcoat.',
      basePricePkr: 95000,
      baseDurationDays: '4–5 Days',
      deliverables: [
        'Full multi-stage paint correction to 98% clarity',
        '8.5 mil self-healing TPU PPF (impact zone or full wrap)',
        'Seamless wrapped panel edges & badge alignment',
        'Ceramic PPF topcoat + complete interior leather shield',
      ],
    },
  ],
  addOns: [
    { id: 'headlight-restoration', label: 'Headlight Clarity & UV Seal', pricePkr: 6500 },
    { id: 'glass-ceramic', label: 'All-Glass Rain Repellent', pricePkr: 8000 },
    { id: 'engine-bay', label: 'Engine Bay Steam & Dressing', pricePkr: 5500 },
    { id: 'ozone-treatment', label: 'Cabin Ozone Neutralization', pricePkr: 4500 },
  ],
  comparisons: [
    {
      id: 'exterior-paint',
      label: 'Exterior Paint',
      shortLabel: 'Paint',
      afterImage: '/src/assets/images/after_gloss_showcase_1797504372089.jpg',
      imageAlt: 'Obsidian luxury sedan front quarter under inspection lighting',
      beforeCaption: 'Heavy wash marring, micro-swirls & UV haze',
      afterCaption: '2-stage correction + 9H infrared ceramic gloss',
      defectMode: 'swirls',
      inspectionMetric: '98% Defect Reduction · 114 GU Gloss',
    },
    {
      id: 'interior-cabin',
      label: 'Interior Cabin',
      shortLabel: 'Cabin',
      afterImage: '/src/assets/images/craft_interior_cabin_1797504371174.jpg',
      imageAlt: 'Restored luxury perforated Nappa leather and Alcantara cockpit',
      beforeCaption: 'Body-oil shine, embedded grit & faded grain',
      afterCaption: 'Dry-steam extraction + matte OEM leather shield',
      defectMode: 'interior',
      inspectionMetric: '160°C Vapor Clean · Zero Residue',
    },
    {
      id: 'ppf-hydrophobic',
      label: 'PPF & Hydrophobic',
      shortLabel: 'PPF',
      afterImage: '/src/assets/images/craft_ppf_ceramic_1797504371072.jpg',
      imageAlt: 'Tight water beading on ceramic-coated and PPF-protected fender',
      beforeCaption: 'Flat sheeting, mineral spots & dull clearcoat',
      afterCaption: '8.5 mil self-healing PPF + hydrophobic topcoat',
      defectMode: 'hydrophobic',
      inspectionMetric: '115° Contact Angle · 8.5 mil Film',
    },
  ],
};

export interface LeadPreset {
  label: string;
  businessName: string;
  sectorAddress: string;
  phoneDisplay: string;
  whatsappNumber: string;
  googleRating: string;
  reviewCount: string;
}

export const LEAD_PRESETS: LeadPreset[] = [
  {
    label: 'Atelier Detailing (Default)',
    businessName: 'Atelier Detailing',
    sectorAddress: '123 ABC Street',
    phoneDisplay: '+1234567',
    whatsappNumber: '1234567',
    googleRating: '4.9',
    reviewCount: '184',
  },
  {
    label: 'Apex Auto Haus Demo',
    businessName: 'Apex Auto Haus',
    sectorAddress: '456 Demo Avenue, Block B',
    phoneDisplay: '+1234567',
    whatsappNumber: '1234567',
    googleRating: '4.8',
    reviewCount: '142',
  },
  {
    label: 'Capital Gloss Lab Demo',
    businessName: 'Capital Gloss Lab',
    sectorAddress: '789 Sample Road, Plaza 2',
    phoneDisplay: '+1234567',
    whatsappNumber: '1234567',
    googleRating: '5.0',
    reviewCount: '96',
  },
];

export function formatPkr(amount: number): string {
  const rounded = Math.round(amount / 500) * 500;
  return `PKR ${rounded.toLocaleString('en-PK')}`;
}
