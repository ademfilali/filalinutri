import { describe, expect, it } from 'vitest';
import {
  CLIMATE_IDS,
  CLIMATE_LOAD_CURVE,
  CLIMATE_MATRIX_BOOST,
  CLIMATE_SEVERITY,
  LAYER_IDS,
  MATRIX_GLYPHS,
  SPECIES_IDS,
  SPECIES_PROFILES,
} from '../src/data/scientificWorkbench';
import {
  buildTemporalBandPath,
  buildTemporalMidPath,
  clamp,
  computeMatrixRows,
  computeRadarData,
  computeTemporalSeries,
  scoreToLevel,
  toRadarPolygon,
} from '../src/lib/scientificWorkbenchModel';
import { phase7En } from '../src/i18n/phase7/en';
import baseline from './fixtures/scientificWorkbenchBaseline.json';

const MONTH_LABELS = phase7En.workbench.temporalMonths;
const SPECIES_LABELS = phase7En.workbench.species;

describe('ScientificWorkbench data integrity', () => {
  it('preserves exact species, climate, and provenance layer identifiers', () => {
    expect(SPECIES_IDS).toEqual(baseline.speciesIds);
    expect(CLIMATE_IDS).toEqual(baseline.climateIds);
    expect(LAYER_IDS).toEqual(baseline.layerIds);
    expect(SPECIES_IDS).toHaveLength(8);
    expect(CLIMATE_IDS).toHaveLength(4);
    expect(LAYER_IDS).toHaveLength(4);
  });

  it('keeps all species coefficients within valid biological concept bounds', () => {
    for (const id of SPECIES_IDS) {
      const profile = SPECIES_PROFILES[id];
      expect(profile.thermalSensitivity).toBeGreaterThan(0);
      expect(profile.thermalSensitivity).toBeLessThanOrEqual(1);
      expect(profile.forageReliance).toBeGreaterThanOrEqual(0);
      expect(profile.forageReliance).toBeLessThanOrEqual(1);
      expect(profile.baselineRadar).toHaveLength(6);
      for (const value of profile.baselineRadar) {
        expect(value).toBeGreaterThanOrEqual(0);
        expect(value).toBeLessThanOrEqual(100);
      }
      expect(profile.baseMatrix).toHaveLength(4);
      for (const score of profile.baseMatrix) {
        expect(Number.isInteger(score)).toBe(true);
        expect(score).toBeGreaterThanOrEqual(0);
        expect(score).toBeLessThanOrEqual(3);
      }
    }
  });

  it('maintains 12-month climate curves and monotonic severity order', () => {
    for (const climate of CLIMATE_IDS) {
      const curve = CLIMATE_LOAD_CURVE[climate];
      expect(curve).toHaveLength(12);
      for (const load of curve) {
        expect(load).toBeGreaterThanOrEqual(0);
        expect(load).toBeLessThanOrEqual(1);
      }
    }

    expect(CLIMATE_SEVERITY.temperate).toBeLessThan(CLIMATE_SEVERITY.mediterranean);
    expect(CLIMATE_SEVERITY.mediterranean).toBeLessThan(CLIMATE_SEVERITY.semi_arid);
    expect(CLIMATE_SEVERITY.semi_arid).toBeLessThan(CLIMATE_SEVERITY.hyper_arid);

    expect(CLIMATE_MATRIX_BOOST.temperate).toBeLessThan(CLIMATE_MATRIX_BOOST.mediterranean);
    expect(CLIMATE_MATRIX_BOOST.mediterranean).toBeLessThan(CLIMATE_MATRIX_BOOST.semi_arid);
    expect(CLIMATE_MATRIX_BOOST.semi_arid).toBeLessThan(CLIMATE_MATRIX_BOOST.hyper_arid);
  });

  it('defines glyphs for every sensitivity matrix level', () => {
    expect(Object.keys(MATRIX_GLYPHS).sort()).toEqual(['critical', 'high', 'low', 'moderate']);
    for (const glyph of Object.values(MATRIX_GLYPHS)) {
      expect(glyph.length).toBeGreaterThan(0);
    }
  });
});

describe('ScientificWorkbench pure helpers', () => {
  it('clamps numeric values accurately', () => {
    expect(clamp(50, 0, 100)).toBe(50);
    expect(clamp(-10, 0, 100)).toBe(0);
    expect(clamp(120, 0, 100)).toBe(100);
    expect(clamp(0, 0, 100)).toBe(0);
    expect(clamp(100, 0, 100)).toBe(100);
  });

  it('maps discrete scores to matrix levels', () => {
    expect(scoreToLevel(0)).toBe('low');
    expect(scoreToLevel(1)).toBe('moderate');
    expect(scoreToLevel(2)).toBe('high');
    expect(scoreToLevel(3)).toBe('critical');
    expect(scoreToLevel(4)).toBe('critical');
  });
});

describe('ScientificWorkbench baseline output parity', () => {
  it('matches pre-refactor temporal series and SVG paths for all 32 species × climate pairs', () => {
    expect(MONTH_LABELS).toHaveLength(12);

    for (const climate of CLIMATE_IDS) {
      for (const species of SPECIES_IDS) {
        const key = `${species}__${climate}` as keyof typeof baseline.temporal;
        const expected = baseline.temporal[key];
        const series = computeTemporalSeries(climate, species, MONTH_LABELS);

        expect(series).toHaveLength(12);
        const comparableSeries = series.map(({ monthIndex, mid, low, high, thermalClass }) => ({
          monthIndex,
          mid,
          low,
          high,
          thermalClass,
        }));

        expect(comparableSeries).toEqual(expected.series);
        expect(buildTemporalBandPath(series)).toBe(expected.bandPath);
        expect(buildTemporalMidPath(series)).toBe(expected.midPath);

        for (const pt of series) {
          expect(pt.low).toBeLessThanOrEqual(pt.mid);
          expect(pt.mid).toBeLessThanOrEqual(pt.high);
        }
      }
    }
  });

  it('matches pre-refactor radar profiles and polygons for all 32 species × climate pairs', () => {
    for (const climate of CLIMATE_IDS) {
      for (const species of SPECIES_IDS) {
        const key = `${species}__${climate}` as keyof typeof baseline.radar;
        const expected = baseline.radar[key];
        const radar = computeRadarData(climate, species);

        expect(radar.refValues).toEqual(expected.refValues);
        expect(radar.activeValues).toEqual(expected.activeValues);
        expect(toRadarPolygon(radar.refValues)).toBe(expected.refPoly);
        expect(toRadarPolygon(radar.activeValues)).toBe(expected.activePoly);
      }
    }
  });

  it('matches pre-refactor sensitivity matrix dimensions and values for all 4 climates', () => {
    for (const climate of CLIMATE_IDS) {
      const expectedRows = baseline.matrix[climate];
      const rows = computeMatrixRows(climate, SPECIES_LABELS);

      expect(rows).toHaveLength(8);
      expect(rows.map(({ id, levels }) => ({ id, levels }))).toEqual(expectedRows);
      for (const row of rows) {
        expect(row.label).toBe(SPECIES_LABELS[row.id]);
        expect(row.levels).toHaveLength(4);
      }
    }
  });

  it('shows monotonic thermal stress sensitivity for dairy cattle across climates', () => {
    const julyResilience = CLIMATE_IDS.map(
      (climate) => computeRadarData(climate, 'dairy_cattle').activeValues[3]
    );
    expect(julyResilience[0]).toBeGreaterThanOrEqual(julyResilience[1]);
    expect(julyResilience[1]).toBeGreaterThanOrEqual(julyResilience[2]);
    expect(julyResilience[2]).toBeGreaterThanOrEqual(julyResilience[3]);

    const julyMonitor = CLIMATE_IDS.map(
      (climate) => computeRadarData(climate, 'dairy_cattle').activeValues[5]
    );
    expect(julyMonitor[0]).toBeLessThanOrEqual(julyMonitor[1]);
    expect(julyMonitor[1]).toBeLessThanOrEqual(julyMonitor[2]);
    expect(julyMonitor[2]).toBeLessThanOrEqual(julyMonitor[3]);
  });
});
