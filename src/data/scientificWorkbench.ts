import type {
  DataLayerId,
  WorkbenchClimateId,
  WorkbenchSpeciesId,
} from '../i18n/phase7/types';

export type MatrixLevel = 'low' | 'moderate' | 'high' | 'critical';
export type ThermalClass = 'neutral' | 'moderate' | 'elevated';

export type RadarTuple = [number, number, number, number, number, number];
export type MatrixTuple = [number, number, number, number];
export type MatrixLevelTuple = [MatrixLevel, MatrixLevel, MatrixLevel, MatrixLevel];

export interface SpeciesProfile {
  thermalSensitivity: number; // higher = more sensitive to summer heat
  forageReliance: number; // 0..1
  baselineRadar: RadarTuple;
  baseMatrix: MatrixTuple; // stability, load, forage, biosecurity (0..3)
}

export const SPECIES_IDS: readonly WorkbenchSpeciesId[] = [
  'dairy_cattle',
  'beef_cattle',
  'small_ruminants',
  'camelids',
  'equids',
  'broilers',
  'laying_hens',
  'rabbits',
];

export const CLIMATE_IDS: readonly WorkbenchClimateId[] = [
  'temperate',
  'mediterranean',
  'semi_arid',
  'hyper_arid',
];

export const LAYER_IDS: readonly DataLayerId[] = [
  'observed',
  'reference',
  'estimated',
  'output',
];

// Conceptual illustrative coefficients (0..100 scale) representing broad textbook biological patterns.
// NOT measured farm data, NOT proprietary calculations, NOT validated performance claims.
export const SPECIES_PROFILES: Record<WorkbenchSpeciesId, SpeciesProfile> = {
  dairy_cattle: {
    thermalSensitivity: 1.0,
    forageReliance: 0.9,
    baselineRadar: [84, 86, 88, 66, 78, 72],
    baseMatrix: [2, 2, 3, 2],
  },
  beef_cattle: {
    thermalSensitivity: 0.72,
    forageReliance: 0.85,
    baselineRadar: [86, 82, 86, 74, 80, 58],
    baseMatrix: [2, 1, 3, 1],
  },
  small_ruminants: {
    thermalSensitivity: 0.45,
    forageReliance: 0.88,
    baselineRadar: [82, 78, 90, 84, 86, 62],
    baseMatrix: [2, 1, 3, 2],
  },
  camelids: {
    thermalSensitivity: 0.2,
    forageReliance: 0.82,
    baselineRadar: [88, 74, 92, 95, 90, 48],
    baseMatrix: [3, 0, 2, 1],
  },
  equids: {
    thermalSensitivity: 0.6,
    forageReliance: 0.84,
    baselineRadar: [80, 76, 88, 76, 74, 60],
    baseMatrix: [2, 1, 3, 2],
  },
  broilers: {
    thermalSensitivity: 0.96,
    forageReliance: 0.1,
    baselineRadar: [88, 90, 54, 62, 42, 86],
    baseMatrix: [2, 2, 0, 3],
  },
  laying_hens: {
    thermalSensitivity: 0.88,
    forageReliance: 0.12,
    baselineRadar: [86, 88, 56, 66, 44, 84],
    baseMatrix: [2, 2, 0, 3],
  },
  rabbits: {
    thermalSensitivity: 0.92,
    forageReliance: 0.65,
    baselineRadar: [80, 82, 84, 60, 68, 82],
    baseMatrix: [1, 2, 2, 3],
  },
};

export const CLIMATE_LOAD_CURVE: Record<WorkbenchClimateId, readonly number[]> = {
  temperate: [0, 0, 0, 0.05, 0.12, 0.22, 0.34, 0.32, 0.18, 0.05, 0, 0],
  mediterranean: [0, 0, 0.04, 0.14, 0.32, 0.58, 0.82, 0.78, 0.52, 0.22, 0.06, 0],
  semi_arid: [0.02, 0.04, 0.14, 0.3, 0.56, 0.82, 0.96, 0.92, 0.68, 0.36, 0.12, 0.02],
  hyper_arid: [0.04, 0.08, 0.24, 0.48, 0.78, 0.98, 1.0, 1.0, 0.82, 0.5, 0.2, 0.05],
};

export const CLIMATE_SEVERITY: Record<WorkbenchClimateId, number> = {
  temperate: 0,
  mediterranean: 0.35,
  semi_arid: 0.65,
  hyper_arid: 0.92,
};

export const CLIMATE_MATRIX_BOOST: Record<WorkbenchClimateId, number> = {
  temperate: 0,
  mediterranean: 0.35,
  semi_arid: 0.7,
  hyper_arid: 1,
};

export const MATRIX_GLYPHS: Record<MatrixLevel, string> = {
  low: '▪',
  moderate: '▪▪',
  high: '▪▪▪',
  critical: '◆',
};

export const TEMPORAL_CHART = {
  width: 680,
  height: 250,
  pad: { top: 22, right: 20, bottom: 34, left: 44 },
  yMin: 66,
  yMax: 108,
  yTicks: [70, 80, 90, 100] as const,
} as const;

export const RADAR_CHART = {
  cx: 185,
  cy: 148,
  maxRadius: 78,
  gridLevels: [25, 50, 75, 100] as const,
} as const;
