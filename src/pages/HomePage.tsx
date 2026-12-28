import React, { Suspense, lazy } from 'react';
import { ArrowRight, ExternalLink, Mail, MessageSquare } from 'lucide-react';
import { ApproachScreeningRoom } from '../components/ApproachScreeningRoom';
import { DeferredMount } from '../components/DeferredMount';
import { ErrorBoundary } from '../components/ErrorBoundary';
import { HeroSection } from '../components/HeroSection';
import { IntegratedSystemSection } from '../components/IntegratedSystemSection';
import { VisualizationFallback } from '../components/LoadingShell';
import { PartnersSection } from '../components/PartnersSection';
import { ScientificFoundationSection } from '../components/ScientificFoundationSection';
import { SpeciesAtlasSection } from '../components/SpeciesAtlasSection';
import { FIELD_PHOTOS, FOUNDER_3D_MEDIA, VERIFIED_CONTACT, toWebpUrl } from '../data/assets';
import { TranslationBundle } from '../i18n';
import type { Phase5Bundle } from '../i18n/phase5';
import type { Phase7Bundle } from '../i18n/phase7/types';
import { InternalLink } from '../components/InternalLink';
import { PageId } from '../types';

const WorldOutlookMap = lazy(() =>
  import('../components/WorldOutlookMap').then((m) => ({ default: m.WorldOutlookMap }))
);

interface HomePageProps {
  t: TranslationBundle;
  phase5: Phase5Bundle;
  phase7: Phase7Bundle;
  onNavigate: (page: PageId) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ t, phase5, phase7, onNavigate }) => {

  const platformPhotoMap: Record<'livestock' | 'nutrition' | 'crops' | 'intelligence', string> = {
    livestock: FIELD_PHOTOS.dairyCowPortrait,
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

      {/* 3. THE PLATFORM — ARCHITECTURAL HAIRLINE GRID */}
      <section className="border-b border-slate-200 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="editorial-kicker-light">
                {t.home.platformSection.kicker}
              </p>
              <h2 className="mt-2.5 font-editorial text-3xl font-medium tracking-[-0.012em] text-[#0F172A] sm:text-4xl lg:text-[2.85rem] lg:leading-[1.08] [text-wrap:balance]">
                {t.home.platformSection.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                {t.home.platformSection.subtitle}
              </p>
            </div>
            <InternalLink
              to="platform"
              onNavigate={onNavigate}
              className="inline-flex min-h-[42px] items-center gap-2 border border-[#0A2558] px-4 py-2 text-sm font-semibold text-[#0A2558] transition-colors hover:bg-[#0A2558] hover:text-white whitespace-nowrap shrink-0"
            >
              <span>{t.common.explorePlatform}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </InternalLink>
          </div>

          <div className="mt-10 grid gap-px border border-slate-200 bg-slate-200 lg:grid-cols-12">
            {t.home.platformSection.cards.map((card, index) => {
              const spanClass =
                index === 0 || index === 3 ? 'lg:col-span-7' : 'lg:col-span-5';
              const isDarkDigitalTwin = card.id === 'intelligence';
              return (
                <article
                  key={card.id}
                  className={`${spanClass} flex flex-col justify-between bg-[#FAFAF8] transition-colors hover:bg-white`}
                >
                  <div className="grid h-full sm:grid-cols-12">
                    <div className="sm:col-span-7 flex flex-col justify-between p-6 sm:p-8">
                      <div>
                        <p className="font-display text-[11px] font-medium tracking-[0.04em] text-[#7B633A] tabular-nums rtl:tracking-normal">
                          {String(index + 1).padStart(2, '0')} · {card.metricsLabel}
                        </p>
                        <h3 className="mt-2.5 font-editorial text-2xl font-medium leading-tight text-[#0F172A]">
                          {card.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-slate-600">
                          {card.description}
                        </p>
                      </div>
                      <div className="mt-6 border-t border-slate-200 pt-4">
                        <InternalLink
                          to={card.page}
                          onNavigate={onNavigate}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A2558] hover:underline underline-offset-4"
                        >
                          <span>{t.common.learnMore}</span>
                          <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
                        </InternalLink>
                      </div>
                    </div>
                    <div
                      className={`sm:col-span-5 min-h-[220px] border-t sm:border-t-0 sm:border-s border-slate-200 ${
                        isDarkDigitalTwin ? 'bg-[#050A14]' : 'bg-slate-100'
                      }`}
                    >
                      <picture className="block h-full w-full">
                        <source srcSet={toWebpUrl(platformPhotoMap[card.id]) ?? undefined} type="image/webp" />
                        <img
                          src={platformPhotoMap[card.id]}
                          alt={card.id === 'livestock' ? phase7.livestockDairyPortraitCaption : card.title}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className={`h-full w-full object-cover ${
                            card.id === 'livestock' ? 'object-[50%_28%]' : 'object-center'
                          }`}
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
      <ScientificFoundationSection
        copy={phase5.scienceFoundation}
        ipNotice={phase7.ipNotice}
        scienceCta={phase7.scienceCta}
        onNavigate={onNavigate}
      />

      {/* 6. INTEGRATED AGRONOMY-TO-FEEDING ARCHITECTURE */}
      <IntegratedSystemSection copy={phase5.integratedSystem} onNavigate={onNavigate} />

      {/* 7. INTERNATIONAL OUTLOOK */}
      <section className="border-b border-slate-800 bg-[#061430] py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="editorial-kicker-dark">
              {t.home.internationalSection.kicker}
            </p>
            <h2 className="mt-2.5 font-editorial text-3xl font-medium tracking-[-0.012em] text-white sm:text-4xl lg:text-[2.85rem] lg:leading-[1.08] [text-wrap:balance]">
              {t.home.internationalSection.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              {t.home.internationalSection.subtitle}
            </p>
          </div>

          <div className="mt-10">
            <DeferredMount fallback={<VisualizationFallback variant="map" />}>
              <ErrorBoundary variant="section">
                <Suspense fallback={<VisualizationFallback variant="map" />}>
                  <WorldOutlookMap
                    regions={t.home.internationalSection.regions}
                    note={t.home.internationalSection.note}
                    mapCopy={t.home.internationalSection.agroclimaticMap}
                    atlasCopy={phase5.atlas}
                  />
                </Suspense>
              </ErrorBoundary>
            </DeferredMount>
          </div>
        </div>
      </section>

      {/* 8. INSTITUTIONAL NETWORK & FIELD IMPLEMENTATIONS */}
      <PartnersSection copy={phase7.partners} />

      {/* 9. LEADERSHIP & ENGINEERING ORIGIN (CONCISE NON-PORTRAIT STRIP) */}
      <section className="border-b border-slate-200 bg-white py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid border border-slate-200 bg-[#FAFAF8] lg:grid-cols-12">
            <div className="lg:col-span-5 border-b border-slate-200 lg:border-b-0 lg:border-e bg-[#061430] flex flex-col justify-between">
              <div className="flex flex-1 items-center justify-center bg-[radial-gradient(ellipse_at_center,_#0A214A_0%,_#061430_65%,_#040D20_100%)] p-6 sm:p-8">
                <div className="w-full max-w-md aspect-[1264/848]">
                  <picture className="block h-full w-full">
                    <source srcSet={FOUNDER_3D_MEDIA.webp} type="image/webp" />
                    <img
                      src={FOUNDER_3D_MEDIA.png}
                      alt={phase7.founder3dPortrait.alt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain object-center mix-blend-lighten"
                    />
                  </picture>
                </div>
              </div>
              <div className="border-t border-white/10 bg-[#040D20] px-5 py-3.5">
                <p className="font-display text-[11px] font-medium tracking-[0.04em] text-[#C9B182] rtl:tracking-normal">
                  {t.home.founderSection.title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  {phase7.founder3dPortrait.caption}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between p-6 sm:p-10 lg:p-12">
              <div>
                <p className="editorial-kicker-light">
                  {t.home.founderSection.kicker}
                </p>
                <h2 className="mt-2.5 font-editorial text-3xl font-medium tracking-[-0.012em] text-[#0F172A] sm:text-4xl [text-wrap:balance]">
                  {t.home.founderSection.name}
                </h2>
                <p className="mt-1.5 text-sm font-semibold text-[#0A2558]">
                  {t.home.founderSection.title}
                </p>
                <p className="mt-5 text-base leading-relaxed text-slate-600">
                  {t.home.founderSection.bio}
                </p>
              </div>

              <div className="mt-8 border-t border-slate-200 pt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap gap-2">
                  <a
                    href={VERIFIED_CONTACT.portfolioEnUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1.5 border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 transition-colors hover:border-[#0A2558] hover:text-[#0A2558]"
                  >
                    <span>{t.home.founderSection.portfolioEn}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={VERIFIED_CONTACT.portfolioZhUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1.5 border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 transition-colors hover:border-[#0A2558] hover:text-[#0A2558]"
                  >
                    <span>{t.home.founderSection.portfolioZh}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={VERIFIED_CONTACT.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1.5 border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 transition-colors hover:border-[#0A2558] hover:text-[#0A2558]"
                  >
                    <span>{t.home.founderSection.linkedin}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                <InternalLink
                  to="founder"
                  onNavigate={onNavigate}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A2558] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                >
                  <span>{t.home.founderSection.fullProfileCta}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </InternalLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FINAL CTA — DARK INSTITUTIONAL BAND */}
      <section className="bg-[#061430] py-16 text-white sm:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="editorial-kicker-dark">
            FILALINUTRI
          </p>
          <h2 className="mt-3 font-editorial text-3xl font-medium tracking-[-0.012em] text-[#FAFAF8] sm:text-4xl lg:text-[2.95rem] lg:leading-[1.08] [text-wrap:balance]">
            {t.home.finalCta.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            {t.home.finalCta.subtitle}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <InternalLink
              to="contact"
              onNavigate={onNavigate}
              className="inline-flex min-h-[44px] items-center gap-2 border border-[#C9B182] bg-[#C9B182] px-6 py-3 text-sm font-semibold text-[#061430] transition-colors hover:border-[#DFCBA4] hover:bg-[#DFCBA4]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{t.home.finalCta.primaryBtn}</span>
            </InternalLink>
            <a
              href={VERIFIED_CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 border border-white/25 bg-transparent px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#C9B182] hover:text-[#C9B182]"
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
