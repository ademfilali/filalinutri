import React from 'react';
import { ArrowRight, ExternalLink, Mail, MessageSquare } from 'lucide-react';
import { ImageFrame } from '../components/ImageFrame';
import { PageHeroBackdrop } from '../components/PageHeroBackdrop';
import { BRAND_ASSETS, FIELD_PHOTOS, VERIFIED_CONTACT } from '../data/assets';
import { TranslationBundle } from '../i18n';
import type { Phase7Bundle } from '../i18n/phase7/types';
import { PageId } from '../types';

interface FounderPageProps {
  t: TranslationBundle;
  phase7: Phase7Bundle;
  onNavigate: (page: PageId) => void;
}

export const FounderPage: React.FC<FounderPageProps> = ({ t, phase7, onNavigate }) => {
  return (
    <div>
      {/* Dark Institutional Header — Verified Founder Barn Portrait */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#061430] py-16 text-white sm:py-24">
        <PageHeroBackdrop src={FIELD_PHOTOS.livestockPasture} positionClass="object-center" intensity="subtle" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <div className="bg-[#FAFAF8] px-2.5 py-1.5">
                  <img
                    src={BRAND_ASSETS.afLogo}
                    alt="AF — Adem Filali monogram"
                    referrerPolicy="no-referrer"
                    className="h-6 w-auto object-contain"
                  />
                </div>
                <span className="h-4 w-px bg-white/25" aria-hidden="true" />
                <p className="font-mono-data text-xs tracking-[0.12em] text-[#D4A359] uppercase rtl:tracking-normal">
                  {t.founderPage.kicker}
                </p>
              </div>
              <h1 className="mt-4 font-editorial text-4xl font-semibold tracking-tight text-[#FAFAF8] sm:text-5xl [text-wrap:balance]">
                {t.founderPage.name}
              </h1>
              <p className="mt-2 font-mono-data text-xs tracking-[0.08em] text-[#D4A359] uppercase rtl:tracking-normal">
                {t.founderPage.role}
              </p>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {t.founderPage.verifiedBio}
              </p>

              <div className="mt-8 border-t border-white/15 pt-6">
                <h2 className="font-mono-data text-[11px] tracking-[0.12em] text-slate-400 uppercase rtl:tracking-normal">
                  {t.founderPage.linksTitle}
                </h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  <a
                    href={VERIFIED_CONTACT.portfolioEnUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 border border-white/20 bg-[#040D20] px-4 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-[#D4A359] hover:text-[#D4A359]"
                  >
                    <span>{t.home.founderSection.portfolioEn}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={VERIFIED_CONTACT.portfolioZhUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 border border-white/20 bg-[#040D20] px-4 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-[#D4A359] hover:text-[#D4A359]"
                  >
                    <span>{t.home.founderSection.portfolioZh}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={VERIFIED_CONTACT.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 border border-white/20 bg-[#040D20] px-4 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-[#D4A359] hover:text-[#D4A359]"
                  >
                    <span>{t.home.founderSection.linkedin}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex min-h-[44px] items-center gap-2 border border-[#D4A359] bg-[#D4A359] px-5 py-2.5 text-sm font-semibold text-[#061430] transition-colors hover:bg-[#E2B56E]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{t.common.contactFounder}</span>
                </button>
                <a
                  href={VERIFIED_CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 border border-white/25 bg-transparent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#D4A359] hover:text-[#D4A359]"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="mx-auto max-w-sm border border-white/15 bg-[#040D20] lg:max-w-none">
                <ImageFrame
                  src={FIELD_PHOTOS.founderFreestallInspection}
                  alt={phase7.founderPhoto.barnGlassesAlt}
                  aspectClass="aspect-[3/4]"
                  imgClassName="object-cover object-[50%_18%]"
                  priority
                />
                <div className="border-t border-white/10 px-5 py-3.5">
                  <p className="font-mono-data text-[10px] tracking-[0.12em] text-[#D4A359] uppercase rtl:tracking-normal">
                    {phase7.founderPhoto.contextNote}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    {phase7.founderPhoto.barnGlassesCaption}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Engineering & Scientific Domains — Sharp Hairline Grid */}
      <section className="border-b border-slate-200 bg-[#FAFAF8] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-editorial text-3xl font-semibold text-[#0F172A] sm:text-4xl [text-wrap:balance]">
            {t.founderPage.domainsTitle}
          </h2>
          <div className="mt-8 grid gap-px border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
            {t.founderPage.domains.map((dom, idx) => (
              <div key={dom.title} className="bg-white p-6">
                <span className="font-mono-data text-xs text-[#9A6B2F] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-2 font-display text-base font-bold text-[#0A2558]">
                  {dom.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {dom.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Agricultural Engineering & Field Systems Context (Non-Portrait Facility Imagery) */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-editorial text-3xl font-semibold text-[#0F172A] sm:text-4xl [text-wrap:balance]">
              {t.founderPage.engagementTitle}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {t.founderPage.engagementBody}
            </p>
          </div>

          <div className="mt-10 grid gap-px border border-slate-200 bg-slate-200 md:grid-cols-2">
            <div className="bg-[#FAFAF8]">
              <ImageFrame
                src={FIELD_PHOTOS.dairyBarnCorridor}
                alt={t.livestockPage.housingCaption}
                caption={t.livestockPage.housingCaption}
                aspectClass="aspect-[16/10]"
                imgClassName="object-cover object-center"
              />
            </div>
            <div className="bg-[#FAFAF8]">
              <ImageFrame
                src={FIELD_PHOTOS.aerialPlantation}
                alt={t.internationalPage.landscapeCaption}
                caption={t.internationalPage.landscapeCaption}
                aspectClass="aspect-[16/10]"
                imgClassName="object-cover object-center"
              />
            </div>
          </div>

          <div className="mt-10 border-t border-slate-200 pt-6">
            <button
              type="button"
              onClick={() => {
                onNavigate('home');
                window.setTimeout(() => {
                  document.getElementById('institutional-network')?.scrollIntoView({ behavior: 'smooth' });
                }, 150);
              }}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A2558] hover:underline underline-offset-4"
            >
              <span>{phase7.founderPhoto.seePartnersLink}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
