import React from 'react';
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
          <p className="font-mono-data text-xs tracking-[0.14em] text-[#9A6B2F] uppercase rtl:tracking-normal">
            {copy.kicker}
          </p>
          <h2 className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.1] [text-wrap:balance]">
            {copy.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            {copy.subtitle}
          </p>
        </div>

        {/* 3-Category Institutional Grid */}
        <div className="mt-10 grid gap-px border border-slate-200 bg-slate-200 lg:grid-cols-12">
          {/* Category A — Open / None disclosed */}
          <article className="flex flex-col justify-between bg-white p-6 sm:p-8 lg:col-span-4">
            <div>
              <h3 className="font-display text-sm font-bold text-[#0A2558]">
                {copy.catATitle}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {copy.catASub}
              </p>
            </div>
            <div className="mt-8 border border-dashed border-slate-300 bg-[#FAFAF8] p-5">
              <p className="text-xs leading-relaxed text-slate-600">
                {copy.catAEmpty}
              </p>
              <p className="mt-2 font-mono-data text-[10px] tracking-[0.08em] text-slate-400 uppercase rtl:tracking-normal">
                {copy.openSlotLabel}
              </p>
            </div>
          </article>

          {/* Category B — Open / Reserved */}
          <article className="flex flex-col justify-between bg-white p-6 sm:p-8 lg:col-span-4">
            <div>
              <h3 className="font-display text-sm font-bold text-[#0A2558]">
                {copy.catBTitle}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {copy.catBSub}
              </p>
            </div>
            <div className="mt-8 border border-dashed border-slate-300 bg-[#FAFAF8] p-5">
              <p className="text-xs leading-relaxed text-slate-600">
                {copy.catBEmpty}
              </p>
              <p className="mt-2 font-mono-data text-[10px] tracking-[0.08em] text-slate-400 uppercase rtl:tracking-normal">
                {copy.openSlotLabel}
              </p>
            </div>
          </article>

          {/* Category C — Field Users (Société de Cap Bon, unaltered official crest logo) */}
          <article className="flex flex-col justify-between bg-white p-6 sm:p-8 lg:col-span-4">
            <div>
              <h3 className="font-display text-sm font-bold text-[#0A2558]">
                {copy.catCTitle}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {copy.catCSub}
              </p>
            </div>

            <div className="mt-6 border border-slate-200 bg-[#FAFAF8]">
              <div className="flex items-center justify-center border-b border-slate-200 bg-white px-6 py-6">
                <img
                  src={PARTNER_ASSETS.scbLogo}
                  alt={copy.scb.logoAlt}
                  referrerPolicy="no-referrer"
                  className="max-h-36 w-auto object-contain"
                />
              </div>
              <div className="p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-data text-[10px] tracking-[0.08em] text-[#9A6B2F] uppercase rtl:tracking-normal">
                    {copy.scb.classification}
                  </span>
                  <span className="font-mono-data text-[10px] text-slate-500">
                    {copy.scb.country}
                  </span>
                </div>
                <h4 className="mt-2 font-editorial text-2xl font-semibold text-[#0F172A]">
                  {copy.scb.name}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {copy.scb.description}
                </p>
                <p className="mt-3 border-t border-slate-200 pt-2.5 text-[11px] leading-relaxed text-slate-500">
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
