import React from 'react';
import { ArrowRight, ExternalLink, Mail, MessageSquare } from 'lucide-react';
import { ImageFrame } from '../components/ImageFrame';
import { PageHeroBackdrop } from '../components/PageHeroBackdrop';
import { BRAND_ASSETS, FIELD_PHOTOS, FOUNDER_3D_MEDIA, VERIFIED_CONTACT } from '../data/assets';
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
              <div className="flex items-center gap-3.5">
                <img
                  src={BRAND_ASSETS.filaliMarkDark}
                  alt="FILALINUTRI"
                  referrerPolicy="no-referrer"
                  className="h-6 w-auto object-contain"
                />
                <span className="h-4 w-px bg-white/25" aria-hidden="true" />
                <p className="editorial-kicker-dark">
                  {t.founderPage.kicker}
                </p>
              </div>
              <h1 className="mt-4 font-editorial text-4xl font-medium tracking-[-0.012em] text-[#FAFAF8] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.07] [text-wrap:balance]">
                {t.founderPage.name}
              </h1>
              <p className="mt-2 font-display text-xs font-medium tracking-[0.04em] text-[#C9B182] rtl:tracking-normal">
                {t.founderPage.role}
              </p>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {t.founderPage.verifiedBio}
              </p>

              <div className="mt-8 border-t border-white/15 pt-6">
                <h2 className="font-display text-[11px] font-medium tracking-[0.06em] text-slate-400 uppercase rtl:tracking-normal">
                  {t.founderPage.linksTitle}
                </h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  <a
                    href={VERIFIED_CONTACT.portfolioEnUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 border border-white/20 bg-[#040D20] px-4 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-[#C9B182] hover:text-[#C9B182]"
                  >
                    <span>{t.home.founderSection.portfolioEn}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={VERIFIED_CONTACT.portfolioZhUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 border border-white/20 bg-[#040D20] px-4 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-[#C9B182] hover:text-[#C9B182]"
                  >
                    <span>{t.home.founderSection.portfolioZh}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={VERIFIED_CONTACT.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 border border-white/20 bg-[#040D20] px-4 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-[#C9B182] hover:text-[#C9B182]"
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
                  className="inline-flex min-h-[44px] items-center gap-2 border border-[#C9B182] bg-[#C9B182] px-5 py-2.5 text-sm font-semibold text-[#061430] transition-colors hover:border-[#DFCBA4] hover:bg-[#DFCBA4]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{t.common.contactFounder}</span>
                </button>
                <a
                  href={VERIFIED_CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 border border-white/25 bg-transparent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#C9B182] hover:text-[#C9B182]"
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
                  <p className="font-display text-[11px] font-medium leading-relaxed tracking-[0.03em] text-[#C9B182] rtl:tracking-normal">
                    {phase7.founderPhoto.contextNote.split(' · ').map((segment, index, arr) => (
                      <React.Fragment key={segment}>
                        <span className="inline-block">{segment}</span>
                        {index < arr.length - 1 && (
                          <span className="mx-1.5 text-[#C9B182]/55" aria-hidden="true">
                            ·
                          </span>
                        )}
                      </React.Fragment>
                    ))}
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
          <h2 className="font-editorial text-3xl font-medium tracking-[-0.012em] text-[#0F172A] sm:text-4xl [text-wrap:balance]">
            {t.founderPage.domainsTitle}
          </h2>
          <div className="mt-8 grid gap-px border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
            {t.founderPage.domains.map((dom, idx) => (
              <div key={dom.title} className="bg-white p-6">
                <span className="font-mono-data text-xs text-[#7B633A] tabular-nums">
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

      {/* Leadership & Engineering Origin — Conceptual 3D Portrait (Complements Authentic Hero Photograph) */}
      <section className="border-b border-white/10 bg-[#061430] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid border border-white/15 bg-[#040D20]/60 lg:grid-cols-12">
            <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-7 lg:p-12">
              <p className="editorial-kicker-dark">
                {t.home.founderSection.kicker}
              </p>
              <h2 className="mt-2.5 font-editorial text-3xl font-medium tracking-[-0.012em] text-[#FAFAF8] sm:text-4xl [text-wrap:balance]">
                {t.founderPage.name}
              </h2>
              <p className="mt-2 font-display text-xs font-medium tracking-[0.04em] text-[#C9B182] rtl:tracking-normal">
                {t.founderPage.role}
              </p>
              <div className="my-5 h-px w-12 bg-[#C9B182]/60" aria-hidden="true" />
              <p className="max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                {phase7.founder3dPortrait.note}
              </p>
            </div>

            <figure className="flex flex-col border-t border-white/15 bg-[#040D20] lg:col-span-5 lg:border-t-0 lg:border-s">
              <div className="flex flex-1 items-center justify-center bg-[radial-gradient(ellipse_at_center,_#0A214A_0%,_#061430_65%,_#040D20_100%)] p-6 sm:p-8">
                <div className="aspect-[1264/848] w-full max-w-sm">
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
              <figcaption className="border-t border-white/10 px-5 py-3.5 text-xs leading-relaxed text-slate-300">
                {phase7.founder3dPortrait.caption}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Agricultural Engineering & Field Systems Context (Non-Portrait Facility Imagery) */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-editorial text-3xl font-medium tracking-[-0.012em] text-[#0F172A] sm:text-4xl [text-wrap:balance]">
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

          <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-slate-200 pt-6">
            <button
              type="button"
              onClick={() => {
                onNavigate('home');
                window.setTimeout(() => {
                  document.getElementById('institutional-network')?.scrollIntoView({ behavior: 'smooth' });
                }, 150);
              }}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A2558] underline-offset-4 hover:underline"
            >
              <span>{phase7.founderPhoto.seePartnersLink}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-3">
              <img
                src={BRAND_ASSETS.afLogo}
                alt="AF — Adem Filali monogram"
                referrerPolicy="no-referrer"
                className="h-7 w-auto object-contain mix-blend-multiply"
              />
              <span className="h-5 w-px bg-slate-200" aria-hidden="true" />
              <span className="font-display text-xs font-medium tracking-[0.04em] text-slate-500 rtl:tracking-normal">
                {t.founderPage.name}
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
