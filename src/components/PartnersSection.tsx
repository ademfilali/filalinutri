import React from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { PARTNER_ASSETS } from '../data/assets';
import type { Phase7Bundle } from '../i18n/phase7/types';

interface PartnersSectionProps {
  copy: Phase7Bundle['partners'];
}

export const PartnersSection: React.FC<PartnersSectionProps> = ({ copy }) => {
  return (
    <section
      id="institutional-network"
      className="scroll-mt-16 border-b border-slate-200 bg-[#FAFAF8] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="editorial-kicker-light">
            {copy.kicker}
          </p>
          <h2 className="mt-2.5 font-editorial text-3xl font-medium tracking-[-0.012em] text-[#0F172A] sm:text-4xl lg:text-[2.85rem] lg:leading-[1.08] [text-wrap:balance]">
            {copy.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            {copy.subtitle}
          </p>
        </div>

        {/* 3-Category Institutional Grid */}
        <div className="mt-10 grid gap-px border border-slate-200 bg-slate-200 lg:grid-cols-12">
          {/* Category A — Technology & Institutional Partners (ESAM · University of Carthage) */}
          <article className="flex flex-col bg-white p-6 sm:p-8 lg:col-span-4">
            <div>
              <h3 className="font-display text-sm font-bold text-[#0A2558]">
                {copy.catATitle}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {copy.catASub}
              </p>
            </div>

            <div className="mt-6 flex flex-1 flex-col border border-slate-200 bg-[#FAFAF8]">
              {/* Typographic institutional identity plaque (no fabricated emblem) */}
              <div className="flex min-h-[168px] flex-col items-center justify-center border-b border-slate-200 bg-white px-6 py-6 text-center sm:min-h-[192px]">
                <div className="flex flex-col items-center">
                  <span
                    className="font-editorial text-3xl font-medium tracking-[0.14em] text-[#0A2558] sm:text-[2rem]"
                    dir="ltr"
                  >
                    {copy.esam.monogram}
                  </span>
                  <span className="mt-3 h-px w-12 bg-[#C9B182]" aria-hidden="true" />
                  <span className="mt-3 font-display text-[11px] font-medium tracking-[0.04em] text-slate-500 rtl:tracking-normal">
                    {copy.esam.affiliationShort}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-display text-[11px] font-medium tracking-[0.03em] text-[#7B633A] rtl:tracking-normal">
                    {copy.esam.classification}
                  </span>
                  <span className="font-mono-data text-[10px] text-slate-500">
                    {copy.esam.country}
                  </span>
                </div>
                <h4 className="mt-2 font-editorial text-2xl leading-tight font-medium text-[#0F172A]">
                  {copy.esam.name.includes('马特尔高等农业学院') ? (
                    <>
                      <span className="inline-block whitespace-nowrap">马特尔高等农业学院</span>
                      {copy.esam.name.replace('马特尔高等农业学院', '').trim() ? (
                        <>
                          {' '}
                          <span className="inline-block whitespace-nowrap">
                            {copy.esam.name.replace('马特尔高等农业学院', '').trim()}
                          </span>
                        </>
                      ) : null}
                    </>
                  ) : (
                    copy.esam.name
                  )}
                </h4>
                <p className="mt-1.5 text-xs font-medium text-[#0A2558]">
                  {copy.affiliationLabel}: {copy.esam.affiliation}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                  {copy.esam.description}
                </p>
                <div className="mt-3 pb-3">
                  <a
                    href={copy.esam.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono-data text-[11px] font-medium text-[#0A2558] underline-offset-4 transition-colors hover:text-[#7B633A] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A2558]"
                  >
                    <span>{copy.websiteLabel}:</span>
                    <span dir="ltr">{copy.esam.websiteDisplay}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 rtl:-scale-x-100" aria-hidden="true" />
                  </a>
                </div>
                <p className="mt-auto border-t border-slate-200 pt-2.5 text-[11px] leading-relaxed text-slate-500">
                  {copy.esam.scopeNote}
                </p>
              </div>
            </div>
          </article>

          {/* Category B — Agricultural Companies & Operational Partners (COOPAKAL SARL) */}
          <article className="flex flex-col bg-white p-6 sm:p-8 lg:col-span-4">
            <div>
              <h3 className="font-display text-sm font-bold text-[#0A2558]">
                {copy.catBTitle}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {copy.catBSub}
              </p>
            </div>

            <div className="mt-6 flex flex-1 flex-col border border-slate-200 bg-[#FAFAF8]">
              {/* Typographic cooperative identity plaque (no fabricated emblem) */}
              <div className="flex min-h-[168px] flex-col items-center justify-center border-b border-slate-200 bg-white px-6 py-6 text-center sm:min-h-[192px]">
                <div className="flex flex-col items-center">
                  <span
                    className="font-editorial text-2xl font-medium tracking-[0.12em] text-[#0A2558] sm:text-[1.75rem]"
                    dir="ltr"
                  >
                    {copy.coopakal.monogram}
                  </span>
                  <span className="mt-3 h-px w-12 bg-[#C9B182]" aria-hidden="true" />
                  <span className="mt-3 font-display text-[11px] font-medium tracking-[0.04em] text-slate-500 rtl:tracking-normal">
                    {copy.coopakal.country}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-display text-[11px] font-medium tracking-[0.03em] text-[#7B633A] rtl:tracking-normal">
                    {copy.coopakal.classification}
                  </span>
                </div>
                <h4 className="mt-2 font-editorial text-2xl leading-tight font-medium text-[#0F172A]">
                  {copy.coopakal.name}
                </h4>
                <p className="mt-1.5 text-xs font-medium text-[#0A2558]">
                  {copy.coopakal.fullName}
                </p>
                <p className="mt-2 inline-flex items-start gap-1.5 text-[11px] leading-snug text-slate-500">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7B633A]" aria-hidden="true" />
                  <span>
                    <span className="sr-only">{copy.locationLabel}: </span>
                    {copy.coopakal.location}
                  </span>
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                  {copy.coopakal.description}
                </p>
                <div className="mt-3 pb-3">
                  <a
                    href={copy.coopakal.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono-data text-[11px] font-medium text-[#0A2558] underline-offset-4 transition-colors hover:text-[#7B633A] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A2558]"
                  >
                    <span>{copy.websiteLabel}:</span>
                    <span dir="ltr">{copy.coopakal.websiteDisplay}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 rtl:-scale-x-100" aria-hidden="true" />
                  </a>
                </div>
                <p className="mt-auto border-t border-slate-200 pt-2.5 text-[11px] leading-relaxed text-slate-500">
                  {copy.coopakal.scopeNote}
                </p>
              </div>
            </div>
          </article>

          {/* Category C — Field Users (Société de Cap Bon, unaltered official crest logo) */}
          <article className="flex flex-col bg-white p-6 sm:p-8 lg:col-span-4">
            <div>
              <h3 className="font-display text-sm font-bold text-[#0A2558]">
                {copy.catCTitle}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {copy.catCSub}
              </p>
            </div>

            <div className="mt-6 flex flex-1 flex-col border border-slate-200 bg-[#FAFAF8]">
              <div className="flex min-h-[168px] items-center justify-center border-b border-slate-200 bg-white px-6 py-6 sm:min-h-[192px]">
                <picture>
                  <source srcSet={PARTNER_ASSETS.scbLogoWebp} type="image/webp" />
                  <img
                    src={PARTNER_ASSETS.scbLogo}
                    alt={copy.scb.logoAlt}
                    referrerPolicy="no-referrer"
                    className="max-h-36 w-auto object-contain"
                  />
                </picture>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-display text-[11px] font-medium tracking-[0.03em] text-[#7B633A] rtl:tracking-normal">
                    {copy.scb.classification}
                  </span>
                  <span className="font-mono-data text-[10px] text-slate-500">
                    {copy.scb.country}
                  </span>
                </div>
                <h4 className="mt-2 font-editorial text-2xl leading-tight font-medium text-[#0F172A]">
                  {copy.scb.name}
                </h4>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                  {copy.scb.description}
                </p>
                <p className="mt-auto border-t border-slate-200 pt-2.5 text-[11px] leading-relaxed text-slate-500">
                  {copy.scb.scopeNote}
                </p>
              </div>
            </div>
          </article>
        </div>

        <p className="mt-6 border-t border-slate-200 pt-4 text-xs leading-relaxed text-slate-500">
          {copy.integrityNote}
        </p>
      </div>
    </section>
  );
};
