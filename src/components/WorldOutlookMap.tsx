import React, { useEffect, useMemo, useRef, useState } from 'react';
import { geoGraticule10, geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature, merge, mesh } from 'topojson-client';
import type { FeatureCollection, Geometry } from 'geojson';
import type { GeometryCollection, Topology } from 'topojson-specification';
import worldAtlasRaw from 'world-atlas/countries-110m.json';
import {
  AGROCLIMATIC_ZONES,
  AgroclimaticZoneId,
  MAP_ANNOTATIONS,
  ZONE_META_BY_ID,
  canonicalCountryId,
  getMarketTier,
} from '../data/agroclimaticMap';
import { CLIMATE_DATA } from '../data/assets';
import { KOPPEN_CLASSES, type KoppenClassMeta } from '../data/koppenClasses';
import type { TranslationBundle } from '../i18n';
import type { Phase5Bundle } from '../i18n/phase5';

interface RegionItem {
  name: string;
  focus: string;
}

interface WorldOutlookMapProps {
  regions: RegionItem[];
  note: string;
  mapCopy: TranslationBundle['home']['internationalSection']['agroclimaticMap'];
  atlasCopy: Phase5Bundle['atlas'];
}

type LayerMode = 'all' | 'markets' | 'climate';

interface CountryProperties {
  name?: string;
}

interface ProbeReading {
  lon: number;
  lat: number;
  koppen: KoppenClassMeta | null;
}

const VIEW_WIDTH = 1000;
const VIEW_HEIGHT = 500;
const RASTER_W = 1440;
const RASTER_H = 720;

export const WorldOutlookMap: React.FC<WorldOutlookMapProps> = ({
  regions,
  note,
  mapCopy,
  atlasCopy,
}) => {
  const [layerMode, setLayerMode] = useState<LayerMode>('all');
  const [selectedZone, setSelectedZone] = useState<AgroclimaticZoneId>('arid');
  const [hoveredZone, setHoveredZone] = useState<AgroclimaticZoneId | null>(null);
  const [probe, setProbe] = useState<ProbeReading | null>(null);
  const [koppenGrid, setKoppenGrid] = useState<Uint8Array | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const activeZoneId = hoveredZone ?? selectedZone;
  const activeZoneMeta = ZONE_META_BY_ID[activeZoneId];
  const activeZoneCopy = mapCopy.zones[activeZoneId];

  // Pre-compute Natural Earth 1:110m geometry with continuous Morocco fusion (ISO 504 + 732)
  const cartography = useMemo(() => {
    const topology = worldAtlasRaw as unknown as Topology<{
      countries: GeometryCollection<CountryProperties>;
    }>;

    const allGeoms = topology.objects.countries.geometries;
    const allCountries = feature(
      topology,
      topology.objects.countries,
    ) as unknown as FeatureCollection<Geometry, CountryProperties>;

    const habitableFeatures = allCountries.features.filter(
      (f) => String(f.id ?? '') !== '010',
    );
    const habitableGeoms = allGeoms.filter((g) => String(g.id ?? '') !== '010');

    const habitableCollection: FeatureCollection<Geometry, CountryProperties> = {
      type: 'FeatureCollection',
      features: habitableFeatures,
    };

    const projection = geoNaturalEarth1()
      .rotate([-18, 0, 0])
      .fitExtent(
        [
          [20, 22],
          [VIEW_WIDTH - 20, VIEW_HEIGHT - 22],
        ],
        habitableCollection,
      );

    const pathGen = geoPath(projection);
    const graticulePath = pathGen(geoGraticule10()) ?? '';
    const spherePath = pathGen({ type: 'Sphere' }) ?? '';

    const isPolygonal = (
      g: GeometryCollection<CountryProperties>['geometries'][number],
    ): g is Extract<GeometryCollection<CountryProperties>['geometries'][number], { type: 'Polygon' | 'MultiPolygon' }> =>
      g.type === 'Polygon' || g.type === 'MultiPolygon';

    // Merge all habitable landmasses into a single clean land clip mask
    const landClipPath = pathGen(merge(topology, habitableGeoms.filter(isPolygonal))) ?? '';

    // Merge ISO 504 and ISO 732 so Morocco is rendered as one continuous target-market area
    const moroccoGeoms = allGeoms.filter((g) => {
      const id = String(g.id ?? '').padStart(3, '0');
      return (id === '504' || id === '732') && isPolygonal(g);
    });
    const moroccoContinuousPath = pathGen(merge(topology, moroccoGeoms.filter(isPolygonal))) ?? '';

    // Country outlines excluding the internal dividing line between 504 and 732
    const countryBorderMesh = pathGen(
      mesh(topology, topology.objects.countries, (a, b) => {
        if (String(a.id ?? '') === '010' || String(b.id ?? '') === '010') return false;
        const aCanon = canonicalCountryId(a.id);
        const bCanon = canonicalCountryId(b.id);
        // Never draw an internal border separating ISO 504 and ISO 732
        if (aCanon === '504' && bCanon === '504') return false;
        return a !== b;
      }),
    ) ?? '';

    // Outer perimeter mesh for Tier 1 Core Geographic Markets
    const coreBorderMesh = pathGen(
      mesh(topology, topology.objects.countries, (a, b) => {
        if (String(a.id ?? '') === '010' && String(b.id ?? '') === '010') return false;
        const aName = (a.properties as CountryProperties | undefined)?.name;
        const bName = (b.properties as CountryProperties | undefined)?.name;
        const aCore = getMarketTier(a.id, aName) === 'core';
        const bCore = getMarketTier(b.id, bName) === 'core';
        return aCore !== bCore;
      }),
    ) ?? '';

    // Outer perimeter mesh for Tier 2 Additional Target Countries (FR, DE, ES, NL, BE, US, CA, CN)
    const additionalBorderMesh = pathGen(
      mesh(topology, topology.objects.countries, (a, b) => {
        const aName = (a.properties as CountryProperties | undefined)?.name;
        const bName = (b.properties as CountryProperties | undefined)?.name;
        const aAdd = getMarketTier(a.id, aName) === 'additional';
        const bAdd = getMarketTier(b.id, bName) === 'additional';
        return aAdd !== bAdd;
      }),
    ) ?? '';

    // Subtle tier tint masks (using continuous Morocco merged path for ISO 504)
    const tierFills = habitableFeatures
      .filter((f) => String(f.id ?? '').padStart(3, '0') !== '732')
      .map((f, idx) => {
        const idStr = String(f.id ?? '').padStart(3, '0');
        const isMorocco = idStr === '504';
        const d = isMorocco ? moroccoContinuousPath : pathGen(f);
        if (!d) return null;
        return {
          key: `${f.id ?? f.properties?.name ?? idx}-${idx}`,
          d,
          tier: getMarketTier(f.id, f.properties?.name),
        };
      })
      .filter((x): x is { key: string; d: string; tier: 'core' | 'additional' | 'global' } => Boolean(x));

    const projectedAnnotations = MAP_ANNOTATIONS.map((ann) => {
      const coords = projection([ann.lon, ann.lat]);
      if (!coords) return null;
      return { ...ann, x: coords[0], y: coords[1] };
    }).filter((item): item is NonNullable<typeof item> => Boolean(item));

    return {
      projection,
      graticulePath,
      spherePath,
      landClipPath,
      countryBorderMesh,
      coreBorderMesh,
      additionalBorderMesh,
      tierFills,
      projectedAnnotations,
    };
  }, []);

  // Load real Beck et al. (2023) V3 1991–2020 0.25° indexed grayscale PNG once
  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (cancelled) return;
      const off = document.createElement('canvas');
      off.width = RASTER_W;
      off.height = RASTER_H;
      const ctx = off.getContext('2d', { willReadFrequently: true });
      if (!ctx) return;
      ctx.drawImage(img, 0, 0, RASTER_W, RASTER_H);
      const pixels = ctx.getImageData(0, 0, RASTER_W, RASTER_H).data;
      const grid = new Uint8Array(RASTER_W * RASTER_H);
      for (let i = 0; i < grid.length; i++) {
        grid[i] = pixels[i * 4];
      }
      setKoppenGrid(grid);
    };
    img.src = CLIMATE_DATA.koppenRasterPng;
    return () => {
      cancelled = true;
    };
  }, []);

  // Pre-build natural-earth-projected lookup buffer mapping every output pixel to its exact WGS84 raster index
  const pixelLookup = useMemo(() => {
    const out = new Int32Array(VIEW_WIDTH * VIEW_HEIGHT);
    const invert = cartography.projection.invert;
    if (!invert) {
      out.fill(-1);
      return out;
    }
    for (let y = 0; y < VIEW_HEIGHT; y++) {
      for (let x = 0; x < VIEW_WIDTH; x++) {
        const ll = invert([x + 0.5, y + 0.5]);
        if (!ll) {
          out[y * VIEW_WIDTH + x] = -1;
          continue;
        }
        const [lon, lat] = ll;
        if (lon < -180 || lon > 180 || lat < -90 || lat > 90) {
          out[y * VIEW_WIDTH + x] = -1;
          continue;
        }
        const col = Math.min(RASTER_W - 1, Math.max(0, Math.floor(((lon + 180) / 360) * RASTER_W)));
        const row = Math.min(RASTER_H - 1, Math.max(0, Math.floor(((90 - lat) / 180) * RASTER_H)));
        out[y * VIEW_WIDTH + x] = row * RASTER_W + col;
      }
    }
    return out;
  }, [cartography.projection]);

  // Paint the true sub-national Beck et al. (2023) raster directly into the Natural Earth canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !koppenGrid) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const imageData = ctx.createImageData(VIEW_WIDTH, VIEW_HEIGHT);
    const buf = imageData.data;
    const hasHighlight = hoveredZone !== null;
    const isMarketsOnly = layerMode === 'markets';
    const isClimateOnly = layerMode === 'climate';

    for (let i = 0; i < pixelLookup.length; i++) {
      const rIdx = pixelLookup[i];
      if (rIdx < 0) continue;
      const code = koppenGrid[rIdx];
      if (code <= 0 || code > 30) continue;
      const meta = KOPPEN_CLASSES[code];
      if (!meta) continue;
      const zone = ZONE_META_BY_ID[meta.zoneId];
      const isActive = meta.zoneId === activeZoneId;

      let rgb: [number, number, number] = isActive ? zone.activeRgb : zone.rgb;
      let alpha = 230;

      if (isMarketsOnly) {
        alpha = isActive ? 170 : 120;
      } else if (isClimateOnly) {
        alpha = isActive ? 255 : hasHighlight ? 140 : 228;
      } else {
        alpha = isActive ? 255 : hasHighlight ? 155 : 225;
      }

      const o = i * 4;
      buf[o] = rgb[0];
      buf[o + 1] = rgb[1];
      buf[o + 2] = rgb[2];
      buf[o + 3] = alpha;
    }

    ctx.putImageData(imageData, 0, 0);
  }, [koppenGrid, pixelLookup, layerMode, activeZoneId, hoveredZone]);

  // Sample exact underlying Beck et al. (2023) Köppen-Geiger class at pointer position
  const readPointerClimate = (e: React.MouseEvent<SVGSVGElement>): ProbeReading | null => {
    const svg = svgRef.current;
    const invert = cartography.projection.invert;
    if (!svg || !invert) return null;
    const rect = svg.getBoundingClientRect();
    const sx = ((e.clientX - rect.left) / rect.width) * VIEW_WIDTH;
    const sy = ((e.clientY - rect.top) / rect.height) * VIEW_HEIGHT;
    const ll = invert([sx, sy]);
    if (!ll) return null;
    const [lon, lat] = ll;
    if (!koppenGrid || lon < -180 || lon > 180 || lat < -90 || lat > 90) {
      return { lon, lat, koppen: null };
    }
    const col = Math.min(RASTER_W - 1, Math.max(0, Math.floor(((lon + 180) / 360) * RASTER_W)));
    const row = Math.min(RASTER_H - 1, Math.max(0, Math.floor(((90 - lat) / 180) * RASTER_H)));
    const code = koppenGrid[row * RASTER_W + col];
    const koppen = code >= 1 && code <= 30 ? KOPPEN_CLASSES[code] ?? null : null;
    return { lon, lat, koppen };
  };

  const handleSvgMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const reading = readPointerClimate(e);
    setProbe(reading);
    if (reading?.koppen) {
      setHoveredZone(reading.koppen.zoneId);
    } else {
      setHoveredZone(null);
    }
  };

  const handleSvgClick = (e: React.MouseEvent<SVGSVGElement>) => {
    const reading = readPointerClimate(e);
    setProbe(reading);
    if (reading?.koppen) {
      setSelectedZone(reading.koppen.zoneId);
    }
  };

  const layerTabs: { id: LayerMode; label: string }[] = [
    { id: 'all', label: mapCopy.layerAll },
    { id: 'markets', label: atlasCopy.layerTargetMarkets },
    { id: 'climate', label: mapCopy.layerClimate },
  ];

  const formatCoord = (val: number, pos: string, neg: string) =>
    `${Math.abs(val).toFixed(1)}°${val >= 0 ? pos : neg}`;

  return (
    <div className="space-y-6">
      {/* Main Scientific Atlas Frame */}
      <div className="overflow-hidden border border-white/15 bg-[#040D20]">
        {/* Top Atlas Header Bar */}
        <div className="flex flex-col gap-3 border-b border-white/10 bg-[#061430] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="min-w-0">
            <p className="font-mono-data text-xs tracking-[0.12em] text-[#D4A359] uppercase rtl:tracking-normal">
              {mapCopy.headerTitle}
            </p>
            <p className="mt-0.5 font-mono-data text-[11px] text-slate-400">
              Beck et al. (2023) V3 · 1991–2020 · 0.25° · Natural Earth 1:110m
            </p>
          </div>

          <div
            role="tablist"
            aria-label={mapCopy.headerTitle}
            className="flex flex-wrap items-center gap-1 border border-white/15 bg-[#040D20] p-1"
          >
            {layerTabs.map((tab) => {
              const active = layerMode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setLayerMode(tab.id)}
                  className={`px-3 py-1.5 text-[11px] font-medium transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#D4A359] ${
                    active
                      ? 'bg-[#D4A359] text-[#061430] font-semibold'
                      : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Cartographic Canvas + Side Zone Inspector */}
        <div className="grid lg:grid-cols-12">
          {/* Vector + True Climate Raster Canvas (strictly LTR so geography never mirrors) */}
          <div
            dir="ltr"
            className="relative flex items-center justify-center border-b border-white/10 bg-[#051028] p-2 sm:p-4 lg:col-span-8 lg:border-b-0 lg:border-e"
          >
            <div className="relative w-full aspect-[2/1]">
              {/* Layer 0: Base Ocean Sphere (SVG) */}
              <svg
                viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <defs>
                  <radialGradient id="fn-ocean-grad-v5" cx="52%" cy="46%" r="65%">
                    <stop offset="0%" stopColor="#0C234D" />
                    <stop offset="70%" stopColor="#061430" />
                    <stop offset="100%" stopColor="#040C1E" />
                  </radialGradient>
                  <clipPath id="fn-sphere-clip-v5">
                    <path d={cartography.spherePath} />
                  </clipPath>
                </defs>
                <path
                  d={cartography.spherePath}
                  fill="url(#fn-ocean-grad-v5)"
                  stroke="#223C6B"
                  strokeWidth="1"
                />
                <path
                  d={cartography.graticulePath}
                  fill="none"
                  stroke="#1B3460"
                  strokeWidth="0.55"
                  strokeOpacity="0.65"
                  clipPath="url(#fn-sphere-clip-v5)"
                />
                {/* Land base fallback while PNG raster decodes */}
                <path d={cartography.landClipPath} fill="#182C50" />
              </svg>

              {/* Layer 1: Real Beck et al. (2023) 0.25° Sub-National Köppen-Geiger Raster Canvas */}
              <canvas
                ref={canvasRef}
                width={VIEW_WIDTH}
                height={VIEW_HEIGHT}
                className="pointer-events-none absolute inset-0 h-full w-full"
              />

              {/* Layer 2: Crisp Natural Earth Borders, Continuous Morocco, 3-Tier Market Hierarchy & Interactive Probe */}
              <svg
                ref={svgRef}
                viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
                className="relative z-10 h-full w-full cursor-crosshair"
                role="img"
                aria-label={mapCopy.ariaLabel}
                onMouseMove={handleSvgMove}
                onMouseLeave={() => {
                  setHoveredZone(null);
                  setProbe(null);
                }}
                onClick={handleSvgClick}
              >
                <defs>
                  <clipPath id="fn-land-clip-v5">
                    <path d={cartography.landClipPath} />
                  </clipPath>
                </defs>

                {/* In Target Markets mode, darken non-target countries subtly so tiers pop cleanly */}
                {layerMode === 'markets' && (
                  <g clipPath="url(#fn-land-clip-v5)">
                    {cartography.tierFills.map((tf) => {
                      if (tf.tier === 'core') {
                        return (
                          <path
                            key={tf.key}
                            d={tf.d}
                            fill="#D4A359"
                            fillOpacity="0.22"
                            stroke="none"
                          />
                        );
                      }
                      if (tf.tier === 'additional') {
                        return (
                          <path
                            key={tf.key}
                            d={tf.d}
                            fill="#8CB8E0"
                            fillOpacity="0.20"
                            stroke="none"
                          />
                        );
                      }
                      return (
                        <path
                          key={tf.key}
                          d={tf.d}
                          fill="#040D20"
                          fillOpacity="0.62"
                          stroke="none"
                        />
                      );
                    })}
                  </g>
                )}

                {/* Subtle global country borders (with Morocco internal seam strictly removed) */}
                <path
                  d={cartography.countryBorderMesh}
                  fill="none"
                  stroke="#051028"
                  strokeWidth="0.5"
                  strokeOpacity="0.72"
                  strokeLinejoin="round"
                  pointerEvents="none"
                />

                {/* Tier 2 Additional Target Countries Perimeter (FR, DE, ES, NL, BE, US, CA, CN) */}
                {layerMode !== 'climate' && (
                  <path
                    d={cartography.additionalBorderMesh}
                    fill="none"
                    stroke="#9EC2E6"
                    strokeWidth={layerMode === 'markets' ? '1.35' : '0.95'}
                    strokeLinejoin="round"
                    strokeDasharray={layerMode === 'all' ? '3 1.5' : undefined}
                    pointerEvents="none"
                  />
                )}

                {/* Tier 1 Core Geographic Markets Perimeter (North Africa incl. continuous Morocco, Sub-Saharan Africa, Middle East & GCC) */}
                {layerMode !== 'climate' && (
                  <path
                    d={cartography.coreBorderMesh}
                    fill="none"
                    stroke="#D4A359"
                    strokeWidth={layerMode === 'markets' ? '1.6' : '1.25'}
                    strokeLinejoin="round"
                    pointerEvents="none"
                  />
                )}

                {/* Sphere Outer Rim */}
                <path
                  d={cartography.spherePath}
                  fill="none"
                  stroke="#2B497D"
                  strokeWidth="1"
                  pointerEvents="none"
                />

                {/* Restrained Regional Labels */}
                <g pointerEvents="none">
                  {cartography.projectedAnnotations.map((ann) => {
                    if (layerMode === 'markets' && ann.tier === 'global') return null;
                    const label = mapCopy.regionLabels[ann.key];
                    const tx = ann.x + (ann.dx ?? 0);
                    const ty = ann.y + (ann.dy ?? 0);
                    const isCore = ann.tier === 'core';
                    const isAdd = ann.tier === 'additional';
                    return (
                      <g key={ann.key}>
                        {ann.dot && (
                          <>
                            <line
                              x1={ann.x}
                              y1={ann.y}
                              x2={tx - 3}
                              y2={ty}
                              stroke="#D4A359"
                              strokeWidth="0.9"
                            />
                            <circle
                              cx={ann.x}
                              cy={ann.y}
                              r="2.8"
                              fill="#D4A359"
                              stroke="#061430"
                              strokeWidth="0.9"
                            />
                          </>
                        )}
                        <text
                          x={tx}
                          y={ty}
                          textAnchor={ann.anchor ?? 'middle'}
                          dominantBaseline="middle"
                          fill={isCore ? '#FAFAF8' : isAdd ? '#DBEAFE' : '#CBD5E1'}
                          stroke="#040D20"
                          strokeWidth={isCore ? '2.8' : '2.3'}
                          paintOrder="stroke"
                          fontSize={ann.key === 'qatar' ? '8.5' : isCore ? '9.2' : '8'}
                          fontWeight={isCore ? '700' : isAdd ? '600' : '500'}
                          letterSpacing={isCore ? '0.08em' : '0.06em'}
                          className="font-mono-data uppercase"
                          opacity={isCore ? 0.98 : isAdd ? 0.92 : 0.72}
                        >
                          {label}
                        </text>
                      </g>
                    );
                  })}
                </g>
              </svg>
            </div>
          </div>

          {/* Active Agroclimatic Zone Inspector & Live Pixel Probe */}
          <aside className="flex flex-col justify-between bg-[#061430] p-5 sm:p-6 lg:col-span-4">
            <div className="space-y-4">
              {/* Live Beck et al. (2023) Pixel Probe */}
              <div className="border border-white/10 bg-[#040D20] px-3.5 py-3">
                <p className="font-mono-data text-[10px] tracking-[0.12em] text-[#D4A359] uppercase rtl:tracking-normal">
                  {atlasCopy.probeHeading}
                </p>
                {probe ? (
                  <div className="mt-1.5 space-y-1 text-xs">
                    <p className="font-mono-data text-slate-200 tabular-nums">
                      {probe.koppen
                        ? `${probe.koppen.code} — ${probe.koppen.label}`
                        : atlasCopy.probeOceanLabel}
                    </p>
                    <p className="font-mono-data text-[11px] text-slate-400 tabular-nums">
                      {atlasCopy.probeCoordinatesLabel}: {formatCoord(probe.lat, 'N', 'S')} ·{' '}
                      {formatCoord(probe.lon, 'E', 'W')}
                    </p>
                  </div>
                ) : (
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
                    {atlasCopy.probeHint}
                  </p>
                )}
              </div>

              {/* Active Grouped Agricultural Zone */}
              <div className="border-b border-white/10 pb-3.5">
                <div className="flex items-center gap-2.5">
                  <span
                    className="inline-block h-2.5 w-6 border border-white/30"
                    style={{ backgroundColor: activeZoneMeta.color }}
                    aria-hidden="true"
                  />
                  <span className="font-mono-data text-[11px] text-[#D4A359]">
                    {activeZoneMeta.koppenCode}
                  </span>
                </div>
                <h3 className="mt-2 font-editorial text-2xl font-semibold text-[#FAFAF8] rtl:leading-[1.2] rtl:tracking-normal">
                  {activeZoneCopy.name}
                </h3>
                <p className="mt-1 font-mono-data text-[10px] text-slate-400">
                  {activeZoneCopy.isPriorityCore
                    ? mapCopy.priorityBadge
                    : mapCopy.applicabilityBadge}
                </p>
              </div>

              <div className="space-y-3.5">
                <div>
                  <p className="font-mono-data text-[10px] tracking-[0.12em] text-slate-400 uppercase rtl:tracking-normal">
                    {mapCopy.characteristicsLabel}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-200">
                    {activeZoneCopy.characteristics}
                  </p>
                </div>

                <div className="border-t border-white/10 pt-3.5">
                  <p className="font-mono-data text-[10px] tracking-[0.12em] text-slate-400 uppercase rtl:tracking-normal">
                    {mapCopy.applicationsLabel}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-200">
                    {activeZoneCopy.applications}
                  </p>
                </div>

                <div className="border-t border-white/10 pt-3.5">
                  <p className="font-mono-data text-[10px] tracking-[0.12em] text-slate-400 uppercase rtl:tracking-normal">
                    {mapCopy.regionsLabel}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    {activeZoneCopy.regions}
                  </p>
                </div>
              </div>
            </div>

            {/* 3-Tier Market Hierarchy Key */}
            <div className="mt-5 space-y-2.5 border-t border-white/10 pt-4 text-[11px] text-slate-300">
              <div className="flex items-start gap-2.5">
                <span
                  className="mt-0.5 inline-block h-3 w-5 shrink-0 border border-[#D4A359] bg-[#D4A359]/25"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-[#FAFAF8]">{atlasCopy.tierCoreLabel}</strong>
                  {' — '}
                  {atlasCopy.tierCoreSub}
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <span
                  className="mt-0.5 inline-block h-3 w-5 shrink-0 border border-dashed border-[#9EC2E6] bg-[#8CB8E0]/20"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-[#FAFAF8]">{atlasCopy.tierAdditionalLabel}</strong>
                  {' — '}
                  {atlasCopy.tierAdditionalSub}
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <span
                  className="mt-0.5 inline-block h-3 w-5 shrink-0 border border-white/25 bg-[#1E355C]"
                  aria-hidden="true"
                />
                <span>{atlasCopy.tierGlobalLabel}</span>
              </div>
            </div>
          </aside>
        </div>

        {/* Interactive 8-Zone Köppen-Geiger Legend Strip */}
        <div className="grid grid-cols-1 border-t border-white/10 bg-[#040D20] sm:grid-cols-2 lg:grid-cols-4">
          {AGROCLIMATIC_ZONES.map((zone) => {
            const copy = mapCopy.zones[zone.id];
            const isSelected = selectedZone === zone.id;
            const isActive = activeZoneId === zone.id;
            return (
              <button
                key={zone.id}
                type="button"
                aria-pressed={isSelected}
                onMouseEnter={() => setHoveredZone(zone.id)}
                onMouseLeave={() => setHoveredZone(null)}
                onClick={() => setSelectedZone(zone.id)}
                className={`flex min-h-[56px] items-start gap-3 border-b border-white/10 px-4 py-3 text-start transition-colors sm:border-e focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#D4A359] ${
                  isActive
                    ? 'bg-white/[0.07] text-white'
                    : 'bg-transparent text-slate-300 hover:bg-white/[0.03]'
                }`}
              >
                <span
                  className="mt-1 inline-block h-3 w-3 shrink-0 border border-white/30"
                  style={{ backgroundColor: isActive ? zone.activeColor : zone.color }}
                  aria-hidden="true"
                />
                <span className="min-w-0">
                  <span className="block font-mono-data text-[10px] text-[#D4A359]">
                    {zone.koppenCode}
                  </span>
                  <span className="block text-xs font-medium leading-snug">
                    {copy.name}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Scientific Source, Grouping & Regional Honesty Footer */}
        <div className="space-y-2 border-t border-white/10 bg-[#061430] px-4 py-4 sm:px-6">
          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between">
            <p className="font-mono-data text-[11px] font-medium text-[#D4A359]">
              {atlasCopy.methodologyHeading}
            </p>
            <p className="font-mono-data text-[10px] text-slate-400">
              {atlasCopy.sourceAttribution}
            </p>
          </div>
          <p className="text-xs leading-relaxed text-slate-300">
            {atlasCopy.methodologyBody} {atlasCopy.groupingNote}
          </p>
          <p className="text-[11px] leading-relaxed text-slate-400">
            {atlasCopy.moroccoContinuityNote} {atlasCopy.disclaimerShort} {note}
          </p>
        </div>
      </div>

      {/* Priority & Additional Market Corridors Strip */}
      <div>
        <div className="mb-3 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <p className="font-mono-data text-[11px] tracking-[0.12em] text-[#D4A359] uppercase rtl:tracking-normal">
            {mapCopy.corridorHeading}
          </p>
          <p className="text-xs text-slate-400">
            {atlasCopy.additionalMarketsList}
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {regions.map((reg, idx) => (
            <div
              key={reg.name}
              className="flex flex-col border-t border-[#D4A359]/45 bg-[#0A1D42]/65 px-4 py-4"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-sm font-semibold text-white">
                  {reg.name}
                </h3>
                <span className="font-mono-data text-[11px] text-[#D4A359] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                {reg.focus}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
