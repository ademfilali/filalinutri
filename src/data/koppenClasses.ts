// Official 30-class Köppen-Geiger climate classification table matching Beck et al. (2023) V3
// Source: Beck, H.E. et al. (2023), Scientific Data 10, 724. doi:10.1038/s41597-023-02549-6
// License: CC BY 4.0 (https://www.gloh2o.org/koppen/)
// Maps each exact numeric raster code (1..30) to one of 8 agricultural visualization categories.

import type { AgroclimaticZoneId } from './agroclimaticMap';

export interface KoppenClassMeta {
  value: number;
  code: string;
  label: string;
  group: 'A' | 'B' | 'C' | 'D' | 'E';
  zoneId: AgroclimaticZoneId;
}

export const KOPPEN_CLASSES: Record<number, KoppenClassMeta> = {
  1: { value: 1, code: 'Af', label: 'Tropical rainforest', group: 'A', zoneId: 'humid_tropical' },
  2: { value: 2, code: 'Am', label: 'Tropical monsoon', group: 'A', zoneId: 'humid_tropical' },
  3: { value: 3, code: 'Aw', label: 'Tropical savanna', group: 'A', zoneId: 'tropical_savanna' },
  4: { value: 4, code: 'BWh', label: 'Hot desert', group: 'B', zoneId: 'arid' },
  5: { value: 5, code: 'BWk', label: 'Cold desert', group: 'B', zoneId: 'arid' },
  6: { value: 6, code: 'BSh', label: 'Hot semi-arid', group: 'B', zoneId: 'semi_arid' },
  7: { value: 7, code: 'BSk', label: 'Cold semi-arid', group: 'B', zoneId: 'semi_arid' },
  8: { value: 8, code: 'Csa', label: 'Hot-summer Mediterranean', group: 'C', zoneId: 'mediterranean' },
  9: { value: 9, code: 'Csb', label: 'Warm-summer Mediterranean', group: 'C', zoneId: 'mediterranean' },
  10: { value: 10, code: 'Csc', label: 'Cold-summer Mediterranean', group: 'C', zoneId: 'mediterranean' },
  11: { value: 11, code: 'Cwa', label: 'Monsoon humid subtropical', group: 'C', zoneId: 'subtropical' },
  12: { value: 12, code: 'Cwb', label: 'Subtropical highland', group: 'C', zoneId: 'highland' },
  13: { value: 13, code: 'Cwc', label: 'Cold subtropical highland', group: 'C', zoneId: 'highland' },
  14: { value: 14, code: 'Cfa', label: 'Humid subtropical', group: 'C', zoneId: 'subtropical' },
  15: { value: 15, code: 'Cfb', label: 'Temperate oceanic', group: 'C', zoneId: 'temperate' },
  16: { value: 16, code: 'Cfc', label: 'Subpolar oceanic', group: 'C', zoneId: 'temperate' },
  17: { value: 17, code: 'Dsa', label: 'Hot-summer continental Mediterranean', group: 'D', zoneId: 'temperate' },
  18: { value: 18, code: 'Dsb', label: 'Warm-summer continental Mediterranean', group: 'D', zoneId: 'temperate' },
  19: { value: 19, code: 'Dsc', label: 'Cold-summer continental Mediterranean', group: 'D', zoneId: 'temperate' },
  20: { value: 20, code: 'Dsd', label: 'Very cold continental Mediterranean', group: 'D', zoneId: 'temperate' },
  21: { value: 21, code: 'Dwa', label: 'Hot-summer monsoon continental', group: 'D', zoneId: 'temperate' },
  22: { value: 22, code: 'Dwb', label: 'Warm-summer monsoon continental', group: 'D', zoneId: 'temperate' },
  23: { value: 23, code: 'Dwc', label: 'Subarctic monsoon', group: 'D', zoneId: 'temperate' },
  24: { value: 24, code: 'Dwd', label: 'Extreme subarctic monsoon', group: 'D', zoneId: 'temperate' },
  25: { value: 25, code: 'Dfa', label: 'Hot-summer humid continental', group: 'D', zoneId: 'temperate' },
  26: { value: 26, code: 'Dfb', label: 'Warm-summer humid continental', group: 'D', zoneId: 'temperate' },
  27: { value: 27, code: 'Dfc', label: 'Subarctic', group: 'D', zoneId: 'temperate' },
  28: { value: 28, code: 'Dfd', label: 'Extreme subarctic', group: 'D', zoneId: 'temperate' },
  29: { value: 29, code: 'ET', label: 'Tundra / Alpine', group: 'E', zoneId: 'highland' },
  30: { value: 30, code: 'EF', label: 'Ice cap', group: 'E', zoneId: 'highland' },
};
