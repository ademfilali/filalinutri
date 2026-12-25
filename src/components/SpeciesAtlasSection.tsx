import React, { useState } from 'react';
import { BEEF_MEDIA, FIELD_PHOTOS, SPECIES_MEDIA, toWebpUrl } from '../data/assets';
import type { Phase5Bundle, SpeciesAtlasId } from '../i18n/phase5';

interface SpeciesAtlasSectionProps {
  copy: Phase5Bundle['speciesAtlas'];
}

interface MediaSpec {
  webp?: string | null;
  jpg: string;
  isAuthentic: boolean;
}

export const SpeciesAtlasSection: React.FC<SpeciesAtlasSectionProps> = ({ copy }) => {
  const [selectedId, setSelectedId] = useState<SpeciesAtlasId>('cattle');
  const [cattleView, setCattleView] = useState<'dairy' | 'beef'>('dairy');

  const active =
    copy.entries.find((entry) => entry.id === selectedId) ?? copy.entries[0];

  const getMediaForSpecies = (id: SpeciesAtlasId): MediaSpec => {
    switch (id) {
      case 'cattle': {
        if (cattleView === 'dairy') {
          return {
            webp: toWebpUrl(FIELD_PHOTOS.heroBarnAlley),
            jpg: FIELD_PHOTOS.heroBarnAlley,
            isAuthentic: true,
          };
        }
        return {
          webp: BEEF_MEDIA.line.webp,
          jpg: BEEF_MEDIA.line.png,
          isAuthentic: true,
        };
      }
      case 'equids':
        return {
          webp: toWebpUrl(FIELD_PHOTOS.equinesPaddock),
          jpg: FIELD_PHOTOS.equinesPaddock,
          isAuthentic: true,
        };
      case 'sheep':
        return { ...SPECIES_MEDIA.sheep, isAuthentic: false };
      case 'goats':
        return { ...SPECIES_MEDIA.goats, isAuthentic: false };
      case 'camelids':
        return { ...SPECIES_MEDIA.camelids, isAuthentic: false };
      case 'rabbits':
        return { ...SPECIES_MEDIA.rabbits, isAuthentic: false };
      case 'broilers':
        return { ...SPECIES_MEDIA.broilers, isAuthentic: false };
      case 'laying_hens':
        return { ...SPECIES_MEDIA.layingHens, isAuthentic: false };
    }
  };

  const activeMedia = getMediaForSpecies(active.id);

  return (
    <section className="border-b border-slate-200 bg-[#F1F4F8] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="font-mono-data text-xs tracking-[0.12em] text-[#9A6B2F] uppercase rtl:tracking-normal">
              {copy.kicker}
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.1] [text-wrap:balance]">
              {copy.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {copy.subtitle}
            </p>
          </div>
          <p className="max-w-xs text-xs leading-relaxed text-slate-500">
            {copy.exhibitionNote}
          </p>
        </div>

        {/* Main Exhibition Stage — Asymmetric Photographic Plate + Scientific Dossier */}
        <article className="mt-10 grid overflow-hidden border border-slate-200 bg-white lg:grid-cols-12">
          {/* Dominant Large-Format Visual Plate */}
          <div className="relative bg-[#061430] lg:col-span-7">
            <div className="relative aspect-[4/3] w-full overflow-hidden lg:h-full">
              <picture className="block h-full w-full">
                {activeMedia.webp && <source srcSet={activeMedia.webp} type="image/webp" />}
                <img
                  key={`${active.id}-${cattleView}`}
                  src={activeMedia.jpg}
                  alt={`${active.name} (${active.latin}) — ${active.orientation}`}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center transition-opacity duration-300"
                />
              </picture>

              {/* Measured bottom contrast scrim for readable editorial caption */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#040D20]/90 via-[#040D20]/45 to-transparent"
                aria-hidden="true"
              />

              {/* Unboxed Quiet Caption Metadata inside scrim */}
              <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-5 sm:flex-row sm:items-end sm:justify-between sm:p-6">
                <div className="text-white">
                  <p className="font-mono-data text-[11px] text-[#D4A359] tabular-nums">
                    {active.index} · <span className="italic">{active.latin}</span> ·{' '}
                    <span className="text-slate-200">
                      {activeMedia.isAuthentic ? copy.authenticPhotoTag : copy.editorialVisualTag}
                    </span>
                  </p>
                  <p className="mt-1 text-xs leading-snug text-slate-200 max-w-md">
                    {active.imageSourceNote}
                  </p>
                </div>

                {/* Dairy / Beef switcher specifically for Cattle */}
                {active.id === 'cattle' && (
                  <div
                    role="group"
                    aria-label={active.name}
                    className="flex shrink-0 items-center gap-1 border border-white/25 bg-[#040D20]/70 p-0.5 backdrop-blur-xs"
                  >
                    {(['dairy', 'beef'] as const).map((view) => {
                      const isCurrent = cattleView === view;
                      return (
                        <button
                          key={view}
                          type="button"
                          aria-pressed={isCurrent}
                          onClick={() => setCattleView(view)}
                          className={`px-2.5 py-1 text-[11px] font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A359] ${
                            isCurrent
                              ? 'bg-[#D4A359] text-[#061430] font-semibold'
                              : 'text-slate-200 hover:text-white'
                          }`}
                        >
                          {view === 'dairy' ? copy.cattleDairyLabel : copy.cattleBeefLabel}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Scientific Dossier Column */}
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
            <div className="space-y-5">
              <div className="border-b border-slate-200 pb-4">
                <p className="font-mono-data text-[11px] text-[#9A6B2F]">
                  {copy.orientationLabel} · {active.orientation}
                </p>
                <div className="mt-1.5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="font-editorial text-3xl font-semibold text-[#0F172A]">
                    {active.name}
                  </h3>
                  <span className="font-mono-data text-xs italic text-slate-500">
                    {active.latin}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {active.description}
                </p>
              </div>

              <div>
                <p className="font-mono-data text-[11px] text-slate-500">
                  {copy.systemLabel}
                </p>
                <p className="mt-1 text-sm font-medium text-[#0A2558]">
                  {active.nutritionalSystem}
                </p>
              </div>

              <div className="grid gap-5 border-t border-slate-200 pt-4 sm:grid-cols-2">
                <div>
                  <h4 className="font-mono-data text-[11px] text-slate-500">
                    {copy.stagesLabel}
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-xs leading-snug text-slate-700">
                    {active.stages.map((st) => (
                      <li key={st} className="flex items-start gap-2">
                        <span className="mt-2 h-px w-2.5 shrink-0 bg-[#0A2558]" aria-hidden="true" />
                        <span>{st}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-mono-data text-[11px] text-slate-500">
                    {copy.parametersLabel}
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-xs leading-snug text-slate-700">
                    {active.parameters.map((param) => (
                      <li key={param} className="flex items-start gap-2">
                        <span className="mt-2 h-px w-2.5 shrink-0 bg-[#9A6B2F]" aria-hidden="true" />
                        <span>{param}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* 3-Pillar System Relationship Strip */}
            <div className="mt-6 space-y-2.5 border-t border-slate-200 pt-4">
              <p className="font-mono-data text-[11px] text-slate-500">
                {copy.relationsLabel}
              </p>
              <dl className="space-y-2 text-xs leading-relaxed">
                <div className="grid grid-cols-12 gap-2">
                  <dt className="col-span-4 font-semibold text-[#0A2558]">
                    {copy.relationNutrition}
                  </dt>
                  <dd className="col-span-8 text-slate-600">{active.relations.nutrition}</dd>
                </div>
                <div className="grid grid-cols-12 gap-2">
                  <dt className="col-span-4 font-semibold text-[#0A2558]">
                    {copy.relationPerformance}
                  </dt>
                  <dd className="col-span-8 text-slate-600">{active.relations.performance}</dd>
                </div>
                <div className="grid grid-cols-12 gap-2">
                  <dt className="col-span-4 font-semibold text-[#0A2558]">
                    {copy.relationManagement}
                  </dt>
                  <dd className="col-span-8 text-slate-600">{active.relations.management}</dd>
                </div>
              </dl>
            </div>
          </div>
        </article>

        {/* 8-Plate Photographic Contact Strip */}
        <div
          role="tablist"
          aria-label={copy.tablistLabel}
          className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8"
        >
          {copy.entries.map((entry) => {
            const isSelected = entry.id === active.id;
            const thumb = getMediaForSpecies(entry.id);
            return (
              <button
                key={entry.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(entry.id)}
                className={`group flex flex-col overflow-hidden border text-start transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A2558] ${
                  isSelected
                    ? 'border-[#0A2558] bg-[#0A2558] text-white'
                    : 'border-slate-200 bg-white text-[#0F172A] hover:border-[#0A2558]/50'
                }`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-slate-200">
                  <picture className="block h-full w-full">
                    {thumb.webp && <source srcSet={thumb.webp} type="image/webp" />}
                    <img
                      src={thumb.jpg}
                      alt={entry.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                        isSelected ? 'opacity-100' : 'opacity-85 group-hover:opacity-100'
                      }`}
                    />
                  </picture>
                </div>
                <div className="px-2.5 py-2">
                  <span
                    className={`block font-mono-data text-[10px] tabular-nums ${
                      isSelected ? 'text-[#D4A359]' : 'text-slate-500'
                    }`}
                  >
                    {entry.index}
                  </span>
                  <span className="mt-0.5 block text-xs font-semibold leading-tight truncate">
                    {entry.name}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
