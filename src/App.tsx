/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import {
  LANGUAGES,
  TRANSLATIONS,
  buildHashUrl,
  getSavedLanguage,
  parseHashRoute,
  saveLanguage,
} from './i18n';
import { PHASE5_COPY } from './i18n/phase5';
import { PHASE7_COPY } from './i18n/phase7';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { CropsForagePage } from './pages/CropsForagePage';
import { FounderPage } from './pages/FounderPage';
import { HomePage } from './pages/HomePage';
import { InternationalPage } from './pages/InternationalPage';
import { LivestockPage } from './pages/LivestockPage';
import { NutritionPage } from './pages/NutritionPage';
import { PlatformPage } from './pages/PlatformPage';
import { ScienceTechPage } from './pages/ScienceTechPage';
import { LanguageCode, PageId } from './types';

export default function App() {
  const initialRoute = parseHashRoute();
  const [lang, setLang] = useState<LanguageCode>(() => initialRoute?.lang ?? getSavedLanguage());
  const [currentPage, setCurrentPage] = useState<PageId>(() => initialRoute?.page ?? 'home');

  const t = TRANSLATIONS[lang];
  const phase5 = PHASE5_COPY[lang];
  const phase7 = PHASE7_COPY[lang];
  const langMeta = LANGUAGES[lang];

  // Sync HTML lang, RTL/LTR direction, and SEO metadata per page and language
  useEffect(() => {
    document.documentElement.lang = langMeta.htmlLang;
    document.documentElement.dir = langMeta.dir;
    saveLanguage(lang);

    const pageSeo = t.meta.pages[currentPage];
    document.title = pageSeo.title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', pageSeo.description);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', pageSeo.title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', pageSeo.description);

    const twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) twTitle.setAttribute('content', pageSeo.title);

    const twDesc = document.querySelector('meta[name="twitter:description"]');
    if (twDesc) twDesc.setAttribute('content', pageSeo.description);

    const configuredSiteUrl = (import.meta.env.VITE_SITE_URL || '').trim().replace(/\/+$/, '');
    const existingCanonical = document.querySelector('link[rel="canonical"]');
    const existingOgUrl = document.querySelector('meta[property="og:url"]');

    if (configuredSiteUrl) {
      const pagePath = currentPage === 'home' ? lang : `${lang}/${currentPage}`;
      const canonicalHref = `${configuredSiteUrl}/${pagePath}`;
      if (existingCanonical) {
        existingCanonical.setAttribute('href', canonicalHref);
      } else {
        const link = document.createElement('link');
        link.setAttribute('rel', 'canonical');
        link.setAttribute('href', canonicalHref);
        document.head.appendChild(link);
      }
      if (existingOgUrl) {
        existingOgUrl.setAttribute('content', canonicalHref);
      } else {
        const meta = document.createElement('meta');
        meta.setAttribute('property', 'og:url');
        meta.setAttribute('content', canonicalHref);
        document.head.appendChild(meta);
      }
    } else {
      if (existingCanonical) existingCanonical.remove();
      if (existingOgUrl) existingOgUrl.remove();
    }
  }, [lang, currentPage, langMeta, t]);

  // Listen to browser back/forward hash changes
  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashRoute();
      if (parsed) {
        setLang(parsed.lang);
        setCurrentPage(parsed.page);
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (page: PageId) => {
    setCurrentPage(page);
    const nextHash = buildHashUrl(lang, page);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const changeLanguage = (nextLang: LanguageCode) => {
    setLang(nextLang);
    saveLanguage(nextLang);
    const nextHash = buildHashUrl(nextLang, currentPage);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage t={t} phase5={phase5} phase7={phase7} onNavigate={navigate} />;
      case 'about':
        return <AboutPage t={t} onNavigate={navigate} />;
      case 'platform':
        return <PlatformPage t={t} onNavigate={navigate} />;
      case 'livestock':
        return <LivestockPage t={t} phase7={phase7} onNavigate={navigate} />;
      case 'nutrition':
        return <NutritionPage t={t} phase7={phase7} onNavigate={navigate} />;
      case 'crops-forage':
        return <CropsForagePage t={t} onNavigate={navigate} />;
      case 'science-technology':
        return <ScienceTechPage t={t} phase7={phase7} onNavigate={navigate} />;
      case 'international':
        return <InternationalPage t={t} phase5={phase5} onNavigate={navigate} />;
      case 'founder':
        return <FounderPage t={t} phase7={phase7} onNavigate={navigate} />;
      case 'contact':
        return <ContactPage t={t} />;
      default:
        return <HomePage t={t} phase5={phase5} phase7={phase7} onNavigate={navigate} />;
    }
  };

  return (
    <div dir={langMeta.dir} className="min-h-screen flex flex-col bg-[#FAFAF8] text-[#0F172A]">
      <Header
        lang={lang}
        currentPage={currentPage}
        t={t}
        overHero={currentPage === 'home'}
        onNavigate={navigate}
        onChangeLanguage={changeLanguage}
      />

      <main className="flex-1" id="main-content">
        {renderPage()}
      </main>

      <Footer
        lang={lang}
        t={t}
        onNavigate={navigate}
        onChangeLanguage={changeLanguage}
      />
    </div>
  );
}
