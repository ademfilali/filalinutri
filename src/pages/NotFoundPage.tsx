import React from 'react';
import { ArrowLeft } from 'lucide-react';
import type { LanguageCode } from '../types';
import { InternalLink } from '../components/InternalLink';

interface NotFoundCopy {
  kicker: string;
  title: string;
  body: string;
  homeBtn: string;
  contactBtn: string;
}

const NOT_FOUND_COPY: Record<LanguageCode, NotFoundCopy> = {
  en: {
    kicker: 'HTTP 404 · Page Not Found',
    title: 'The requested page does not exist',
    body: 'This URL does not match any published FilaliNutri route. Return to the main site or contact us if you followed a broken link.',
    homeBtn: 'Return to homepage',
    contactBtn: 'Contact us',
  },
  fr: {
    kicker: 'HTTP 404 · Page introuvable',
    title: 'La page demandée n’existe pas',
    body: 'Cette adresse ne correspond à aucune page publiée de FilaliNutri. Revenez à l’accueil ou contactez-nous si vous avez suivi un lien invalide.',
    homeBtn: 'Retour à l’accueil',
    contactBtn: 'Nous contacter',
  },
  es: {
    kicker: 'HTTP 404 · Página no encontrada',
    title: 'La página solicitada no existe',
    body: 'Esta URL no coincide con ninguna ruta publicada de FilaliNutri. Vuelva a la página principal o contáctenos si llegó mediante un enlace roto.',
    homeBtn: 'Volver al inicio',
    contactBtn: 'Contacto',
  },
  ar: {
    kicker: 'HTTP 404 · الصفحة غير موجودة',
    title: 'الصفحة المطلوبة غير متوفرة',
    body: 'لا يطابق هذا الرابط أي صفحة منشورة في موقع FilaliNutri. يرجى العودة إلى الصفحة الرئيسية أو التواصل معنا إذا وصلت عبر رابط غير صالح.',
    homeBtn: 'العودة إلى الرئيسية',
    contactBtn: 'تواصل معنا',
  },
  zh: {
    kicker: 'HTTP 404 · 页面未找到',
    title: '您访问的页面不存在',
    body: '此链接不对应 FilaliNutri 的任何已发布页面。请返回首页，或通过联系页面告知我们无效链接。',
    homeBtn: '返回首页',
    contactBtn: '联系我们',
  },
  de: {
    kicker: 'HTTP 404 · Seite nicht gefunden',
    title: 'Die angeforderte Seite existiert nicht',
    body: 'Diese URL entspricht keiner veröffentlichten FilaliNutri-Seite. Kehren Sie zur Startseite zurück oder kontaktieren Sie uns bei einem fehlerhaften Link.',
    homeBtn: 'Zur Startseite',
    contactBtn: 'Kontakt',
  },
  it: {
    kicker: 'HTTP 404 · Pagina non trovata',
    title: 'La pagina richiesta non esiste',
    body: 'Questo indirizzo non corrisponde a nessuna pagina pubblicata di FilaliNutri. Torna alla homepage o contattaci se hai seguito un link non valido.',
    homeBtn: 'Torna alla home',
    contactBtn: 'Contattaci',
  },
};

interface NotFoundPageProps {
  lang: LanguageCode;
  requestedPath: string;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ lang, requestedPath }) => {
  const copy = NOT_FOUND_COPY[lang];

  return (
    <section className="flex min-h-[65vh] items-center bg-[#FAFAF8] py-20 sm:py-28">
      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-8">
        <p className="editorial-kicker-light">{copy.kicker}</p>
        <h1 className="mt-3 font-editorial text-4xl font-medium tracking-[-0.012em] text-[#0F172A] sm:text-5xl [text-wrap:balance]">
          {copy.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600">{copy.body}</p>
        <p className="mt-4 border-y border-slate-200 bg-white px-4 py-2.5 font-mono-data text-xs text-slate-500 break-all" dir="ltr">
          {requestedPath}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <InternalLink
            to="home"
            className="inline-flex min-h-[44px] items-center gap-2 border border-[#0A2558] bg-[#0A2558] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#133475]"
          >
            <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            <span>{copy.homeBtn}</span>
          </InternalLink>
          <InternalLink
            to="contact"
            className="inline-flex min-h-[44px] items-center border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#0A2558] hover:text-[#0A2558]"
          >
            {copy.contactBtn}
          </InternalLink>
        </div>
      </div>
    </section>
  );
};
