import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ImageFrame } from '../components/ImageFrame';
import { PageHeroBackdrop } from '../components/PageHeroBackdrop';
import { FIELD_PHOTOS, FIELD_VIDEOS } from '../data/assets';
import { TranslationBundle } from '../i18n';
import type { Phase7Bundle } from '../i18n/phase7/types';
import { InternalLink } from '../components/InternalLink';
import { PageId } from '../types';

interface LivestockPageProps {
  t: TranslationBundle;
  phase7: Phase7Bundle;
  onNavigate: (page: PageId) => void;
}

export const LivestockPage: React.FC<LivestockPageProps> = ({ t, phase7, onNavigate }) => {
  return (
    <div>
      {/* Dark Institutional Header */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#061430] py-16 text-white sm:py-24">
        <PageHeroBackdrop src={FIELD_PHOTOS.dairyBarnCorridor} positionClass="object-center" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="editorial-kicker-dark">
              {t.livestockPage.kicker}
            </p>
            <h1 className="mt-2.5 font-editorial text-4xl font-medium tracking-[-0.012em] text-[#FAFAF8] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.07] [text-wrap:balance]">
              {t.livestockPage.title}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-300">
              {t.livestockPage.lead}
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-[#FAFAF8] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-px border border-slate-200 bg-slate-200 lg:grid-cols-3">
            {t.livestockPage.workflows.map((wf) => (
              <div key={wf.number} className="bg-white p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <span className="font-mono-data text-xs font-semibold text-[#7B633A] tabular-nums">
                    {wf.number}
                  </span>
                  <h2 className="mt-2 font-editorial text-2xl font-medium text-[#0F172A]">
                    {wf.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {wf.description}
                  </p>
                </div>
                <ul className="mt-6 space-y-2 border-t border-slate-200 pt-4 text-xs text-slate-700">
                  {wf.indicators.map((ind) => (
                    <li key={ind} className="flex items-center gap-2.5">
                      <span className="h-px w-2.5 shrink-0 bg-[#0A2558]" aria-hidden="true" />
                      <span>{ind}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fattening Bulls Field Video */}
      <section className="border-b border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="editorial-kicker-light">
                {t.livestockPage.kicker}
              </p>
              <h2 className="mt-2.5 font-editorial text-3xl font-medium tracking-[-0.012em] text-[#0F172A] sm:text-4xl [text-wrap:balance]">
                {t.livestockPage.videoTitle}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {t.livestockPage.videoSubtitle}
              </p>
            </div>

            <div className="lg:col-span-7">
              <figure className="overflow-hidden border border-slate-300 bg-[#061430]">
                <video
                  controls
                  muted
                  playsInline
                  preload="none"
                  poster={FIELD_PHOTOS.livestockPasture}
                  className="aspect-video w-full bg-[#061430] object-contain"
                >
                  <source src={FIELD_VIDEOS.fatteningBulls} type="video/mp4" />
                </video>
                <figcaption className="border-t border-white/10 bg-[#040D20] px-4 py-3 text-xs leading-relaxed text-slate-300">
                  {t.livestockPage.videoCaption}
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Pasture & Clinical Observation Gallery */}
      <section className="bg-[#FAFAF8] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid border border-slate-200 bg-white lg:grid-cols-12">
            <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-5 lg:p-10">
              <p className="editorial-kicker-light">
                {t.livestockPage.kicker}
              </p>
              <h2 className="mt-2.5 font-editorial text-3xl font-medium tracking-[-0.012em] text-[#0F172A] sm:text-4xl [text-wrap:balance]">
                {t.livestockPage.clinicalTitle}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {t.livestockPage.clinicalBody}
              </p>
            </div>
            <div className="border-t border-slate-200 bg-[#FAFAF8] lg:col-span-7 lg:border-t-0 lg:border-s">
              <ImageFrame
                src={FIELD_PHOTOS.dairyCowPortrait}
                alt={phase7.livestockDairyPortraitCaption}
                caption={phase7.livestockDairyPortraitCaption}
                aspectClass="aspect-[4/3]"
                imgClassName="object-cover object-[50%_28%]"
              />
            </div>
          </div>

          <div className="mt-px grid gap-px border border-slate-200 bg-slate-200 sm:grid-cols-2">
            <div className="bg-white">
              <ImageFrame
                src={FIELD_PHOTOS.livestockPasture}
                alt={t.livestockPage.pastureCaption}
                caption={t.livestockPage.pastureCaption}
                aspectClass="aspect-[16/10]"
              />
            </div>
            <div className="bg-white">
              <ImageFrame
                src={FIELD_PHOTOS.ultrasoundScan}
                alt={t.livestockPage.ultrasoundCaption}
                caption={t.livestockPage.ultrasoundCaption}
                aspectClass="aspect-[16/10]"
              />
            </div>
            <div className="bg-white">
              <ImageFrame
                src={FIELD_PHOTOS.calfTraceability}
                alt={t.livestockPage.calfCaption}
                caption={t.livestockPage.calfCaption}
                aspectClass="aspect-[16/10]"
              />
            </div>
            <div className="bg-white">
              <ImageFrame
                src={FIELD_PHOTOS.calfHousingFacility}
                alt={t.livestockPage.housingCaption}
                caption={t.livestockPage.housingCaption}
                aspectClass="aspect-[16/10]"
              />
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <InternalLink
              to="nutrition"
              onNavigate={onNavigate}
              className="inline-flex min-h-[44px] items-center gap-2 border border-[#0A2558] bg-[#0A2558] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#133475]"
            >
              <span>{t.nav.nutrition}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </InternalLink>
            <InternalLink
              to="contact"
              onNavigate={onNavigate}
              className="inline-flex min-h-[44px] items-center border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#0A2558] hover:text-[#0A2558]"
            >
              {t.common.requestDemo}
            </InternalLink>
          </div>
        </div>
      </section>
    </div>
  );
};
