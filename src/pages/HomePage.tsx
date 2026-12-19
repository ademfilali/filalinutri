import React, { useState } from 'react';
import { ArrowRight, ExternalLink, Mail, MessageSquare } from 'lucide-react';
import { ApproachDiagram } from '../components/ApproachDiagram';
import { ImageFrame } from '../components/ImageFrame';
import { SpeciesIcon } from '../components/SpeciesIcon';
import { WorldOutlookMap } from '../components/WorldOutlookMap';
import { FIELD_PHOTOS, VERIFIED_CONTACT } from '../data/assets';
import { TranslationBundle } from '../i18n';
import { PageId, SpeciesId } from '../types';

interface HomePageProps {
  t: TranslationBundle;
  onNavigate: (page: PageId) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ t, onNavigate }) => {
  const [selectedSpecies, setSelectedSpecies] = useState<SpeciesId>('cattle');
  const activeSpecies =
    t.home.speciesSection.species.find((s) => s.id === selectedSpecies) ??
    t.home.speciesSection.species[0];

  const platformPhotoMap: Record<'livestock' | 'nutrition' | 'crops' | 'intelligence', string> = {
    livestock: FIELD_PHOTOS.livestockPasture,
    nutrition: FIELD_PHOTOS.dairyForageFeeding,
    crops: FIELD_PHOTOS.tractorTillage,
    intelligence: FIELD_PHOTOS.digitalTwinStanding,
  };

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-[#061430] text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:grid lg:grid-cols-12 lg:items-stretch lg:gap-12 lg:px-8 lg:py-22">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="font-mono-data text-xs tracking-[0.14em] text-[#D4A359] uppercase">
              {t.home.hero.kicker}
            </p>
            <h1 className="mt-4 font-editorial text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.05]">
              {t.home.hero.headline}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {t.home.hero.supporting}
            </p>
            <p className="mt-5 max-w-xl border-t border-slate-700/80 pt-4 text-sm leading-relaxed text-slate-300">
              {t.home.hero.secondary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('platform')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-[#0A2558] transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0"
              >
                <span>{t.home.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex min-h-[44px] items-center rounded-md border border-slate-500/80 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-white hover:bg-white/5 whitespace-nowrap shrink-0"
              >
                {t.home.hero.secondaryCta}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex min-h-[44px] items-center px-3 py-2.5 text-sm font-medium text-slate-300 underline decoration-slate-500 underline-offset-4 transition-colors hover:text-white whitespace-nowrap shrink-0"
              >
                {t.home.hero.tertiaryCta}
              </button>
            </div>
          </div>

          <div className="mt-10 lg:col-span-6 lg:mt-0 flex flex-col">
            <div className="relative flex-1 overflow-hidden rounded-xl border border-slate-700/80 bg-[#0A1D42]">
              <img
                src={FIELD_PHOTOS.heroBarnAlley}
                alt={t.home.hero.captionPhoto}
                loading="eager"
                referrerPolicy="no-referrer"
                className="h-72 w-full object-cover sm:h-96 lg:h-full"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061430]/85 via-black/15 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5">
                <p className="text-xs text-slate-200">{t.home.hero.captionPhoto}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE FILALINUTRI APPROACH */}
      <section className="border-b border-slate-200 bg-[#FAFAF8] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono-data text-xs tracking-[0.14em] text-[#9A6B2F] uppercase">
              {t.home.approach.kicker}
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.1]">
              {t.home.approach.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {t.home.approach.intro}
            </p>
          </div>

          <div className="mt-10">
            <ApproachDiagram
              nodes={t.home.approach.nodes}
              instruction={t.home.approach.diagramInstruction}
              coreLabel={t.home.approach.coreLabel}
              inputsLabel={t.home.approach.inputsLabel}
              outputsLabel={t.home.approach.outputsLabel}
            />
          </div>
        </div>
      </section>

      {/* 3. THE PLATFORM — ASYMMETRIC BENTO GRID */}
      <section className="border-b border-slate-200 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono-data text-xs tracking-[0.14em] text-[#9A6B2F] uppercase">
                {t.home.platformSection.kicker}
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.1]">
                {t.home.platformSection.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                {t.home.platformSection.subtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('platform')}
              className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-[#0A2558] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              <span>{t.common.explorePlatform}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            {t.home.platformSection.cards.map((card, index) => {
              const spanClass =
                index === 0 || index === 3 ? 'lg:col-span-7' : 'lg:col-span-5';
              const isDarkDigitalTwin = card.id === 'intelligence';
              return (
                <article
                  key={card.id}
                  className={`${spanClass} flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-[#FAFAF8] transition-colors hover:border-[#0A2558]/40`}
                >
                  <div className="grid h-full sm:grid-cols-12">
                    <div className="sm:col-span-7 flex flex-col justify-between p-6 sm:p-7">
                      <div>
                        <p className="font-mono-data text-xs text-slate-500">
                          {card.metricsLabel}
                        </p>
                        <h3 className="mt-2 font-display text-xl font-bold text-[#0F172A]">
                          {card.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-slate-600">
                          {card.description}
                        </p>
                      </div>
                      <div className="mt-6">
                        <button
                          type="button"
                          onClick={() => onNavigate(card.page)}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A2558] hover:underline underline-offset-4"
                        >
                          <span>{t.common.learnMore}</span>
                          <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                    <div
                      className={`sm:col-span-5 min-h-[210px] border-t sm:border-t-0 sm:border-s border-slate-200 ${
                        isDarkDigitalTwin ? 'bg-[#050A14]' : 'bg-slate-100'
                      }`}
                    >
                      <img
                        src={platformPhotoMap[card.id]}
                        alt={card.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. MULTI-SPECIES MANAGEMENT */}
      <section className="border-b border-slate-200 bg-[#F1F4F8] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono-data text-xs tracking-[0.14em] text-[#9A6B2F] uppercase">
              {t.home.speciesSection.kicker}
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.1]">
              {t.home.speciesSection.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {t.home.speciesSection.subtitle}
            </p>
          </div>

          {/* Species Selector Tabs */}
          <div
            className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7"
            role="tablist"
            aria-label={t.home.speciesSection.kicker}
          >
            {t.home.speciesSection.species.map((sp) => {
              const active = sp.id === activeSpecies.id;
              return (
                <button
                  key={sp.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedSpecies(sp.id)}
                  className={`flex flex-col items-start gap-2 rounded-lg border p-3.5 text-start transition-colors ${
                    active
                      ? 'border-[#0A2558] bg-[#0A2558] text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <SpeciesIcon
                    species={sp.id}
                    className={`h-6 w-6 ${active ? 'text-[#D4A359]' : 'text-[#0A2558]'}`}
                  />
                  <span className="font-display text-sm font-semibold">{sp.name}</span>
                </button>
              );
            })}
          </div>

          {/* Active Species Detail Panel */}
          <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-baseline gap-3">
                  <h3 className="font-display text-2xl font-bold text-[#0F172A]">
                    {activeSpecies.name}
                  </h3>
                  <span className="font-mono-data text-xs italic text-slate-500">
                    {activeSpecies.latin}
                  </span>
                </div>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  {activeSpecies.focus}
                </p>

                <div className="mt-5 rounded-lg border border-slate-200 bg-[#FAFAF8] p-4">
                  <span className="block font-mono-data text-xs text-[#9A6B2F] uppercase">
                    {t.home.speciesSection.referenceHeading}
                  </span>
                  <span className="mt-1 block text-sm font-medium text-[#0F172A]">
                    {activeSpecies.nutritionalSystem}
                  </span>
                </div>

                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  <div>
                    <h4 className="font-display text-xs font-semibold tracking-wider text-slate-500 uppercase">
                      {t.home.speciesSection.stageHeading}
                    </h4>
                    <ul className="mt-2.5 space-y-2 text-sm text-slate-700">
                      {activeSpecies.physiologicalStages.map((stage) => (
                        <li key={stage} className="flex items-center gap-2.5">
                          <span className="h-px w-3 shrink-0 bg-[#0A2558]" aria-hidden="true" />
                          <span>{stage}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-display text-xs font-semibold tracking-wider text-slate-500 uppercase">
                      {t.home.speciesSection.parametersHeading}
                    </h4>
                    <ul className="mt-2.5 space-y-2 text-sm text-slate-700">
                      {activeSpecies.keyParameters.map((param) => (
                        <li key={param} className="flex items-center gap-2.5">
                          <span className="h-px w-3 shrink-0 bg-[#9A6B2F]" aria-hidden="true" />
                          <span>{param}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Authentic Visual Slot (Cattle / Equines real photos; clean biological specification frame for other species) */}
              <div className="lg:col-span-5">
                {activeSpecies.id === 'cattle' ? (
                  <ImageFrame
                    src={FIELD_PHOTOS.beefGenetics}
                    alt={activeSpecies.name}
                    aspectClass="aspect-[16/10]"
                  />
                ) : activeSpecies.id === 'equines' ? (
                  <ImageFrame
                    src={FIELD_PHOTOS.equinesPaddock}
                    alt={activeSpecies.name}
                    aspectClass="aspect-[16/10]"
                  />
                ) : (
                  <div className="flex aspect-[16/11] flex-col items-center justify-center rounded-lg border border-slate-200 bg-[#FAFAF8] p-8 text-center">
                    <SpeciesIcon
                      species={activeSpecies.id}
                      className="h-20 w-20 text-[#0A2558]"
                    />
                    <p className="mt-4 font-display text-lg font-semibold text-[#0F172A]">
                      {activeSpecies.name}
                    </p>
                    <p className="mt-1 font-mono-data text-xs italic text-slate-500">
                      {activeSpecies.latin}
                    </p>
                    <p className="mt-3 max-w-xs text-xs leading-relaxed text-slate-600">
                      {activeSpecies.nutritionalSystem}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SCIENTIFIC FOUNDATION */}
      <section className="border-b border-slate-200 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono-data text-xs tracking-[0.14em] text-[#9A6B2F] uppercase">
              {t.home.scienceSection.kicker}
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.1]">
              {t.home.scienceSection.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {t.home.scienceSection.subtitle}
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {/* INRAE Column */}
            <div className="rounded-xl border border-slate-200 bg-[#FAFAF8] p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold text-[#0A2558]">
                {t.home.scienceSection.inraeTitle}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {t.home.scienceSection.inraeBody}
              </p>
              <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-slate-200 pt-5">
                {t.home.scienceSection.inraeUnits.map((unit) => (
                  <div
                    key={unit}
                    className="rounded border border-slate-200 bg-white px-3 py-2 font-mono-data text-xs text-[#0F172A]"
                  >
                    {unit}
                  </div>
                ))}
              </div>
            </div>

            {/* American Net Energy Column */}
            <div className="rounded-xl border border-slate-200 bg-[#FAFAF8] p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold text-[#0A2558]">
                {t.home.scienceSection.neTitle}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {t.home.scienceSection.neBody}
              </p>
              <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-slate-200 pt-5">
                {t.home.scienceSection.neUnits.map((unit) => (
                  <div
                    key={unit}
                    className="rounded border border-slate-200 bg-white px-3 py-2 font-mono-data text-xs text-[#0F172A]"
                  >
                    {unit}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 4 Context Dimensions */}
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.home.scienceSection.dimensions.map((dim) => (
              <div key={dim.title} className="rounded-lg border border-slate-200 bg-white p-5">
                <h4 className="font-display text-sm font-semibold text-[#0F172A]">{dim.title}</h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{dim.detail}</p>
              </div>
            ))}
          </div>

          <p className="mt-6 rounded-lg border border-slate-200 bg-slate-50 px-5 py-3.5 text-xs leading-relaxed text-slate-600">
            {t.home.scienceSection.disclaimer}
          </p>
        </div>
      </section>

      {/* 6. CROPS AND FORAGE */}
      <section className="border-b border-slate-200 bg-[#FAFAF8] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="font-mono-data text-xs tracking-[0.14em] text-[#9A6B2F] uppercase">
                {t.home.cropsSection.kicker}
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.1]">
                {t.home.cropsSection.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                {t.home.cropsSection.subtitle}
              </p>

              <div className="mt-7 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
                {t.home.cropsSection.crops.map((crop) => (
                  <div
                    key={crop.name}
                    className="flex flex-col gap-1 p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <h3 className="font-display text-sm font-semibold text-[#0F172A]">
                        {crop.name}
                      </h3>
                      <p className="text-xs text-slate-600">{crop.role}</p>
                    </div>
                    <span className="font-mono-data text-xs text-[#9A6B2F] shrink-0">
                      {crop.keyMetric}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => onNavigate('crops-forage')}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-[#0A2558] px-4 py-2 text-sm font-semibold text-[#0A2558] transition-colors hover:bg-[#0A2558] hover:text-white"
                >
                  <span>{t.home.cropsSection.cta}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 grid gap-4 sm:grid-cols-2">
              <ImageFrame
                src={FIELD_PHOTOS.northAfricanPlains}
                alt={t.home.cropsSection.altPlains}
                aspectClass="aspect-[4/5]"
                className="sm:col-span-1"
              />
              <div className="flex flex-col gap-4">
                <ImageFrame
                  src={FIELD_PHOTOS.mechanizedBaling}
                  alt={t.home.cropsSection.altBaling}
                  aspectClass="aspect-[4/3]"
                />
                <ImageFrame
                  src={FIELD_PHOTOS.silageMacro}
                  alt={t.home.cropsSection.altSilage}
                  aspectClass="aspect-[4/3]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. INTERNATIONAL OUTLOOK */}
      <section className="border-b border-slate-800 bg-[#061430] py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono-data text-xs tracking-[0.14em] text-[#D4A359] uppercase">
              {t.home.internationalSection.kicker}
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.65rem] lg:leading-[1.1]">
              {t.home.internationalSection.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              {t.home.internationalSection.subtitle}
            </p>
          </div>

          <div className="mt-10">
            <WorldOutlookMap
              regions={t.home.internationalSection.regions}
              note={t.home.internationalSection.note}
            />
          </div>
        </div>
      </section>

      {/* 8. FOUNDER */}
      <section className="border-b border-slate-200 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <ImageFrame
                src={FIELD_PHOTOS.founderCorporate}
                alt={t.home.founderSection.name}
                aspectClass="aspect-[3/4]"
                imgClassName="object-cover object-center"
              />
            </div>

            <div className="lg:col-span-7">
              <p className="font-mono-data text-xs tracking-[0.14em] text-[#9A6B2F] uppercase">
                {t.home.founderSection.kicker}
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
                {t.home.founderSection.name}
              </h2>
              <p className="mt-1 text-sm font-semibold text-[#0A2558]">
                {t.home.founderSection.title}
              </p>
              <p className="mt-5 text-base leading-relaxed text-slate-600">
                {t.home.founderSection.bio}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={VERIFIED_CONTACT.portfolioEnUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-slate-200 bg-[#FAFAF8] px-3.5 py-2 text-xs font-semibold text-slate-800 hover:border-[#0A2558] hover:text-[#0A2558]"
                >
                  <span>{t.home.founderSection.portfolioEn}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={VERIFIED_CONTACT.portfolioZhUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-slate-200 bg-[#FAFAF8] px-3.5 py-2 text-xs font-semibold text-slate-800 hover:border-[#0A2558] hover:text-[#0A2558]"
                >
                  <span>{t.home.founderSection.portfolioZh}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={VERIFIED_CONTACT.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-slate-200 bg-[#FAFAF8] px-3.5 py-2 text-xs font-semibold text-slate-800 hover:border-[#0A2558] hover:text-[#0A2558]"
                >
                  <span>{t.home.founderSection.linkedin}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => onNavigate('founder')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A2558] hover:underline underline-offset-4"
                >
                  <span>{t.home.founderSection.fullProfileCta}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FINAL CTA */}
      <section className="bg-[#F1F4F8] py-16 sm:py-22">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-editorial text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl lg:text-[2.65rem]">
            {t.home.finalCta.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
            {t.home.finalCta.subtitle}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#0A2558] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#133475]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{t.home.finalCta.primaryBtn}</span>
            </button>
            <a
              href={VERIFIED_CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#0A2558] hover:text-[#0A2558]"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              <span>{t.home.finalCta.secondaryBtn}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
