import React from 'react';
import { ArrowRight, ExternalLink, Mail, MessageSquare } from 'lucide-react';
import { ApproachScreeningRoom } from '../components/ApproachScreeningRoom';
import { HeroSection } from '../components/HeroSection';
import { ImageFrame } from '../components/ImageFrame';
import { IntegratedSystemSection } from '../components/IntegratedSystemSection';
import { ScientificFoundationSection } from '../components/ScientificFoundationSection';
import { SpeciesAtlasSection } from '../components/SpeciesAtlasSection';
import { WorldOutlookMap } from '../components/WorldOutlookMap';
import { FIELD_PHOTOS, VERIFIED_CONTACT, toWebpUrl } from '../data/assets';
import { TranslationBundle } from '../i18n';
import type { Phase5Bundle } from '../i18n/phase5';
import { PageId } from '../types';

interface HomePageProps {
  t: TranslationBundle;
  phase5: Phase5Bundle;
  onNavigate: (page: PageId) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ t, phase5, onNavigate }) => {

  const platformPhotoMap: Record<'livestock' | 'nutrition' | 'crops' | 'intelligence', string> = {
    livestock: FIELD_PHOTOS.livestockPasture,
    nutrition: FIELD_PHOTOS.dairyForageFeeding,
    crops: FIELD_PHOTOS.tractorTillage,
    intelligence: FIELD_PHOTOS.digitalTwinStanding,
  };

  return (
    <div>
      {/* 1. CINEMATIC HERO SECTION */}
      <HeroSection t={t} onNavigate={onNavigate} />

      {/* 2. THE FILALINUTRI APPROACH — MULTI-SCREEN DOCUMENTARY SCREENING ROOM */}
      <section id="approach" className="scroll-mt-16 border-b border-white/10 bg-[#061430] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ApproachScreeningRoom approach={t.home.approach} />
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
                      <picture className="block h-full w-full">
                        <source srcSet={toWebpUrl(platformPhotoMap[card.id]) ?? undefined} type="image/webp" />
                        <img
                          src={platformPhotoMap[card.id]}
                          alt={card.title}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      </picture>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. MULTI-SPECIES EXHIBITION ATLAS */}
      <SpeciesAtlasSection copy={phase5.speciesAtlas} />

      {/* 5. SCIENTIFIC & STATISTICAL FOUNDATION */}
      <ScientificFoundationSection copy={phase5.scienceFoundation} />

      {/* 6. INTEGRATED AGRONOMY-TO-FEEDING ARCHITECTURE */}
      <IntegratedSystemSection copy={phase5.integratedSystem} onNavigate={onNavigate} />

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
              mapCopy={t.home.internationalSection.agroclimaticMap}
              atlasCopy={phase5.atlas}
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
