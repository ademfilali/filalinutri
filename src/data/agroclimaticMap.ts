// Scientifically grounded Köppen-Geiger 8-category visual architecture & 3-tier target-market layers
// Climate raster: Beck, H.E. et al. (2023) V3 (1991–2020, CC BY 4.0), resampled to 0.25° WGS84.
// Cartography: Natural Earth 1:110m (world-atlas/countries-110m.json).
// Regional note: ISO 504 and ISO 732 are geometrically merged so Morocco is displayed as one
// continuous target-market area with no artificial internal boundary.

export type AgroclimaticZoneId =
  | 'arid'
  | 'semi_arid'
  | 'mediterranean'
  | 'tropical_savanna'
  | 'humid_tropical'
  | 'temperate'
  | 'subtropical'
  | 'highland';

export type MarketTier = 'core' | 'additional' | 'global';

export interface ZoneVisualMeta {
  id: AgroclimaticZoneId;
  color: string;
  rgb: [number, number, number];
  activeColor: string;
  activeRgb: [number, number, number];
  stroke: string;
  koppenCode: string;
  hatch?: boolean;
}

export const AGROCLIMATIC_ZONES: ZoneVisualMeta[] = [
  {
    id: 'arid',
    color: '#A98451',
    rgb: [169, 132, 81],
    activeColor: '#D6AA69',
    activeRgb: [214, 170, 105],
    stroke: '#4C3B22',
    koppenCode: 'BWh / BWk',
    hatch: true,
  },
  {
    id: 'semi_arid',
    color: '#836C49',
    rgb: [131, 108, 73],
    activeColor: '#B59663',
    activeRgb: [181, 150, 99],
    stroke: '#3F3423',
    koppenCode: 'BSh / BSk',
  },
  {
    id: 'mediterranean',
    color: '#638057',
    rgb: [99, 128, 87],
    activeColor: '#8BB27B',
    activeRgb: [139, 178, 123],
    stroke: '#2F3B2A',
    koppenCode: 'Csa / Csb / Csc',
  },
  {
    id: 'tropical_savanna',
    color: '#3D7364',
    rgb: [61, 115, 100],
    activeColor: '#5DA692',
    activeRgb: [93, 166, 146],
    stroke: '#203730',
    koppenCode: 'Aw',
  },
  {
    id: 'humid_tropical',
    color: '#225951',
    rgb: [34, 89, 81],
    activeColor: '#37897E',
    activeRgb: [55, 137, 126],
    stroke: '#152F2C',
    koppenCode: 'Af / Am',
  },
  {
    id: 'temperate',
    color: '#32567A',
    rgb: [50, 86, 122],
    activeColor: '#5282B4',
    activeRgb: [82, 130, 180],
    stroke: '#19293B',
    koppenCode: 'Cfb / Cfc / D*',
  },
  {
    id: 'subtropical',
    color: '#4B6F8F',
    rgb: [75, 111, 143],
    activeColor: '#72A0C9',
    activeRgb: [114, 160, 201],
    stroke: '#243342',
    koppenCode: 'Cfa / Cwa',
  },
  {
    id: 'highland',
    color: '#736C8C',
    rgb: [115, 108, 140],
    activeColor: '#9E96BC',
    activeRgb: [158, 150, 188],
    stroke: '#363341',
    koppenCode: 'Cwb / Cwc / ET / EF',
  },
];

export const ZONE_META_BY_ID: Record<AgroclimaticZoneId, ZoneVisualMeta> = AGROCLIMATIC_ZONES.reduce(
  (acc, zone) => {
    acc[zone.id] = zone;
    return acc;
  },
  {} as Record<AgroclimaticZoneId, ZoneVisualMeta>,
);

// Canonical country normalization helper: fuses ISO 732 into ISO 504 (continuous Morocco target-market area)
export function canonicalCountryId(id: string | number | undefined): string | undefined {
  if (id === undefined) return undefined;
  const padded = String(id).padStart(3, '0');
  return padded === '732' ? '504' : padded;
}

// Tier 1: Core Geographic Target Markets (North Africa & Maghreb, Sub-Saharan Africa, Middle East & MENA incl. GCC)
export const CORE_MARKET_IDS = new Set<string>([
  // North Africa & Maghreb (Morocco continuous area represented as canonical ISO 504)
  '012', // Algeria
  '434', // Libya
  '504', // Morocco (continuous area)
  '788', // Tunisia
  '818', // Egypt
  // Sub-Saharan Africa
  '024', '072', '108', '120', '140', '148', '178', '180', '204', '226',
  '231', '232', '262', '266', '270', '288', '324', '384', '404', '426',
  '430', '450', '454', '466', '478', '508', '516', '562', '566', '624',
  '646', '686', '694', '706', '710', '716', '728', '729', '748', '768',
  '800', '834', '854', '894',
  // Middle East & Levant
  '275', '364', '368', '376', '400', '422', '760', '887',
  // Gulf Cooperation Council (GCC) within MENA — collective regional representation
  // Note: Bahrain ('048') is below Natural Earth 1:110m polygon resolution, retained for schema completeness
  '048', // Bahrain
  '414', // Kuwait
  '512', // Oman
  '634', // Qatar
  '682', // Saudi Arabia
  '784', // United Arab Emirates
]);

export const CORE_NAME_FALLBACKS = new Set<string>(['Somaliland']);

// Tier 2: Additional Target Countries & Markets (Europe, North America, China, Australia)
export const ADDITIONAL_MARKET_IDS = new Set<string>([
  '250', // France
  '276', // Germany
  '724', // Spain
  '528', // Netherlands
  '056', // Belgium
  '840', // United States
  '124', // Canada
  '156', // China
  '036', // Australia
]);

export function getMarketTier(id: string | number | undefined, name?: string): MarketTier {
  const key = canonicalCountryId(id);
  if (key && CORE_MARKET_IDS.has(key)) return 'core';
  if (name && CORE_NAME_FALLBACKS.has(name)) return 'core';
  if (key && ADDITIONAL_MARKET_IDS.has(key)) return 'additional';
  return 'global';
}

export function isPriorityCountry(id: string | number | undefined, name?: string): boolean {
  return getMarketTier(id, name) === 'core';
}

export interface MapAnnotation {
  key:
    | 'northAfrica'
    | 'sahel'
    | 'subSaharan'
    | 'gcc'
    | 'europe'
    | 'southAsia'
    | 'eastAsia'
    | 'latinAmerica'
    | 'oceania'
    | 'northAmerica';
  lon: number;
  lat: number;
  tier: MarketTier;
  dx?: number;
  dy?: number;
  anchor?: 'start' | 'middle' | 'end';
  dot?: boolean;
}

export const MAP_ANNOTATIONS: MapAnnotation[] = [
  { key: 'northAfrica', lon: 6, lat: 28, tier: 'core' },
  { key: 'sahel', lon: 13, lat: 14.5, tier: 'core' },
  { key: 'subSaharan', lon: 22, lat: -8, tier: 'core' },
  { key: 'gcc', lon: 46, lat: 22, tier: 'core' },
  { key: 'europe', lon: 6, lat: 48, tier: 'additional' },
  { key: 'northAmerica', lon: -100, lat: 48, tier: 'additional' },
  { key: 'eastAsia', lon: 105, lat: 36, tier: 'additional' },
  { key: 'oceania', lon: 134, lat: -25, tier: 'additional' },
  { key: 'southAsia', lon: 78, lat: 21, tier: 'global' },
  { key: 'latinAmerica', lon: -60, lat: -15, tier: 'global' },
];
