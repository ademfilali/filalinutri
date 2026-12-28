/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { LocaleBootFallback, PageLoadingFallback } from './components/LoadingShell';
import { RouteProvider } from './components/RouteContext';
import {
  HREFLANG_CODES,
  LANGUAGES,
  OG_LOCALES,
  ResolvedLocaleBundle,
  VALID_LANGUAGES,
  buildAbsoluteUrl,
  buildRoutePath,
  getCachedLocaleBundle,
  getEnglishFallbackBundle,
  getSavedLanguage,
  loadLocaleBundle,
  parseLocationRoute,
  saveLanguage,
} from './i18n';
import { ensureScriptFont } from './lib/fontLoader';
import { NotFoundPage } from './pages/NotFoundPage';
import { LanguageCode, PageId } from './types';

const HomePage = lazy(() => import('./pages/HomePage').then((m) => ({ default: m.HomePage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const PlatformPage = lazy(() => import('./pages/PlatformPage').then((m) => ({ default: m.PlatformPage })));
const LivestockPage = lazy(() => import('./pages/LivestockPage').then((m) => ({ default: m.LivestockPage })));
const NutritionPage = lazy(() => import('./pages/NutritionPage').then((m) => ({ default: m.NutritionPage })));
const CropsForagePage = lazy(() => import('./pages/CropsForagePage').then((m) => ({ default: m.CropsForagePage })));
const ScienceTechPage = lazy(() => import('./pages/ScienceTechPage').then((m) => ({ default: m.ScienceTechPage })));
const InternationalPage = lazy(() => import('./pages/InternationalPage').then((m) => ({ default: m.InternationalPage })));
const FounderPage = lazy(() => import('./pages/FounderPage').then((m) => ({ default: m.FounderPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function resolveInitialRoute() {
  const saved = getSavedLanguage();
  return parseLocationRoute(window.location.pathname, window.location.hash, saved);
}

export default function App() {
  const [initialRoute] = useState(resolveInitialRoute);
  const [requestedLang, setRequestedLang] = useState<LanguageCode>(initialRoute.lang);
  const [currentPage, setCurrentPage] = useState<PageId>(() =>
    initialRoute.kind === 'page' ? initialRoute.page : 'home'
  );
  const [notFoundPath, setNotFoundPath] = useState<string | null>(() =>
    initialRoute.kind === 'not-found' ? initialRoute.pathname : null
  );
  const [activeBundle, setActiveBundle] = useState<ResolvedLocaleBundle | null>(() =>
    getCachedLocaleBundle(initialRoute.lang)
  );
  const [failedLang, setFailedLang] = useState<LanguageCode | null>(null);
  const [reloadNonce, setReloadNonce] = useState(0);

  const localeRequestRef = useRef(0);

  // Upgrade legacy hash URLs (`/#/fr/founder`, `/#/platform`) or page-only paths cleanly on boot
  useEffect(() => {
    if (initialRoute.kind === 'page' && initialRoute.replacePath) {
      window.history.replaceState(null, '', initialRoute.replacePath);
    }
  }, [initialRoute]);

  // Dynamically load active locale bundle (core + phase5 + phase7) with race-condition guard
  useEffect(() => {
    ensureScriptFont(requestedLang);
    const cached = getCachedLocaleBundle(requestedLang);
    if (cached) {
      localeRequestRef.current += 1;
      setActiveBundle(cached);
      setFailedLang(null);
      saveLanguage(requestedLang);
      return;
    }

    const reqId = ++localeRequestRef.current;
    let cancelled = false;

    loadLocaleBundle(requestedLang)
      .then((bundle) => {
        if (cancelled || reqId !== localeRequestRef.current) return;
        setActiveBundle(bundle);
        setFailedLang(null);
        saveLanguage(requestedLang);
      })
      .catch(() => {
        if (cancelled || reqId !== localeRequestRef.current) return;
        // Fall back safely to English on cold start, or retain the currently active valid locale
        setActiveBundle((prev) => prev ?? getEnglishFallbackBundle());
        setFailedLang(requestedLang);
      });

    return () => {
      cancelled = true;
    };
  }, [requestedLang, reloadNonce]);

  const lang = activeBundle?.lang ?? requestedLang;
  const langMeta = LANGUAGES[lang];

  // Sync HTML lang, RTL/LTR direction, robots, canonical, hreflang cluster, and social metadata
  useEffect(() => {
    if (!activeBundle) {
      document.documentElement.lang = LANGUAGES[requestedLang].htmlLang;
      document.documentElement.dir = LANGUAGES[requestedLang].dir;
      return;
    }

    const resolvedMeta = LANGUAGES[activeBundle.lang];
    document.documentElement.lang = resolvedMeta.htmlLang;
    document.documentElement.dir = resolvedMeta.dir;

    const configuredSiteUrl = (import.meta.env.VITE_SITE_URL || '').trim().replace(/\/+$/, '');
    const existingCanonical = document.querySelector('link[rel="canonical"]');
    const existingOgUrl = document.querySelector('meta[property="og:url"]');
    const existingAlternates = document.querySelectorAll('link[rel="alternate"][data-filalinutri-hreflang]');
    const existingOgAltLocales = document.querySelectorAll('meta[property="og:locale:alternate"]');

    if (notFoundPath) {
      const notFoundTitle = `404 — Page Not Found | ${activeBundle.t.meta.siteName}`;
      document.title = notFoundTitle;
      upsertMeta('name', 'robots', 'noindex, nofollow');
      upsertMeta('property', 'og:title', notFoundTitle);
      upsertMeta('name', 'twitter:title', notFoundTitle);
      if (existingCanonical) existingCanonical.remove();
      if (existingOgUrl) existingOgUrl.remove();
      existingAlternates.forEach((n) => n.remove());
      existingOgAltLocales.forEach((n) => n.remove());
      return;
    }

    const pageSeo = activeBundle.t.meta.pages[currentPage];
    document.title = pageSeo.title;
    upsertMeta('name', 'robots', 'index, follow');
    upsertMeta('name', 'description', pageSeo.description);
    upsertMeta('property', 'og:title', pageSeo.title);
    upsertMeta('property', 'og:description', pageSeo.description);
    upsertMeta('property', 'og:locale', OG_LOCALES[activeBundle.lang]);
    upsertMeta('name', 'twitter:title', pageSeo.title);
    upsertMeta('name', 'twitter:description', pageSeo.description);

    // Keep alternate og:locale tags accurate
    existingOgAltLocales.forEach((n) => n.remove());
    for (const code of VALID_LANGUAGES) {
      if (code === activeBundle.lang) continue;
      const meta = document.createElement('meta');
      meta.setAttribute('property', 'og:locale:alternate');
      meta.setAttribute('content', OG_LOCALES[code]);
      document.head.appendChild(meta);
    }

    // Rebuild canonical + reciprocal hreflang cluster + x-default when VITE_SITE_URL is configured
    existingAlternates.forEach((n) => n.remove());

    if (configuredSiteUrl) {
      const canonicalHref = buildAbsoluteUrl(configuredSiteUrl, activeBundle.lang, currentPage);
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

      const ogImageHref = `${configuredSiteUrl}/assets/media/dairy-barn-ventilation-aisle.jpg`;
      upsertMeta('property', 'og:image', ogImageHref);
      upsertMeta('name', 'twitter:image', ogImageHref);

      for (const code of VALID_LANGUAGES) {
        const alt = document.createElement('link');
        alt.setAttribute('rel', 'alternate');
        alt.setAttribute('hreflang', HREFLANG_CODES[code]);
        alt.setAttribute('href', buildAbsoluteUrl(configuredSiteUrl, code, currentPage));
        alt.setAttribute('data-filalinutri-hreflang', code);
        document.head.appendChild(alt);
      }

      const xDefault = document.createElement('link');
      xDefault.setAttribute('rel', 'alternate');
      xDefault.setAttribute('hreflang', 'x-default');
      xDefault.setAttribute('href', buildAbsoluteUrl(configuredSiteUrl, 'en', currentPage));
      xDefault.setAttribute('data-filalinutri-hreflang', 'x-default');
      document.head.appendChild(xDefault);
    } else {
      if (existingCanonical) existingCanonical.remove();
      if (existingOgUrl) existingOgUrl.remove();
    }
  }, [activeBundle, requestedLang, currentPage, notFoundPath]);

  // Listen to browser back/forward history changes (and legacy pasted hash routes)
  useEffect(() => {
    const syncFromLocation = () => {
      const parsed = parseLocationRoute(
        window.location.pathname,
        window.location.hash,
        getSavedLanguage()
      );
      if (parsed.kind === 'page') {
        if (parsed.replacePath) {
          window.history.replaceState(null, '', parsed.replacePath);
        }
        setNotFoundPath(null);
        setRequestedLang(parsed.lang);
        setCurrentPage(parsed.page);
      } else {
        setRequestedLang(parsed.lang);
        setNotFoundPath(parsed.pathname);
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);
    return () => {
      window.removeEventListener('popstate', syncFromLocation);
      window.removeEventListener('hashchange', syncFromLocation);
    };
  }, []);

  const navigate = useCallback(
    (page: PageId) => {
      setNotFoundPath(null);
      setCurrentPage(page);
      const nextPath = buildRoutePath(requestedLang, page);
      if (window.location.pathname !== nextPath || window.location.hash) {
        window.history.pushState(null, '', nextPath);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [requestedLang]
  );

  const changeLanguage = useCallback(
    (nextLang: LanguageCode) => {
      ensureScriptFont(nextLang);
      setRequestedLang(nextLang);
      setFailedLang(null);
      saveLanguage(nextLang);
      const targetPage = notFoundPath ? 'home' : currentPage;
      if (notFoundPath) {
        setNotFoundPath(null);
        setCurrentPage('home');
      }
      const nextPath = buildRoutePath(nextLang, targetPage);
      if (window.location.pathname !== nextPath || window.location.hash) {
        window.history.pushState(null, '', nextPath);
      }
    },
    [currentPage, notFoundPath]
  );

  const retryLocale = useCallback(() => {
    setFailedLang(null);
    setReloadNonce((n) => n + 1);
  }, []);

  // Avoid flashing English before an initial non-English locale chunk resolves
  if (!activeBundle) {
    return <LocaleBootFallback dir={LANGUAGES[requestedLang].dir} />;
  }

  const { t, phase5, phase7 } = activeBundle;

  const renderPage = () => {
    if (notFoundPath) {
      return <NotFoundPage lang={lang} requestedPath={notFoundPath} />;
    }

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
        return <NotFoundPage lang={lang} requestedPath={window.location.pathname} />;
    }
  };

  return (
    <ErrorBoundary variant="page">
      <RouteProvider lang={lang} onNavigate={navigate}>
        <div dir={langMeta.dir} className="min-h-screen flex flex-col bg-[#FAFAF8] text-[#0F172A]">
          <Header
            lang={lang}
            currentPage={currentPage}
            t={t}
            overHero={!notFoundPath && currentPage === 'home'}
            onNavigate={navigate}
            onChangeLanguage={changeLanguage}
          />

          {failedLang && (
            <div
              role="status"
              aria-live="polite"
              className="border-b border-[#C9B182]/40 bg-[#061430] px-4 py-2.5 text-center text-xs text-slate-200"
            >
              <span>
                Unable to load {LANGUAGES[failedLang].nativeName}. Showing {langMeta.nativeName}.
              </span>{' '}
              <button
                type="button"
                onClick={retryLocale}
                className="ms-2 font-semibold text-[#C9B182] underline underline-offset-2 hover:text-[#DFCBA4]"
              >
                Retry
              </button>
            </div>
          )}

          <main className="flex-1" id="main-content">
            <ErrorBoundary
              variant="page"
              resetKey={notFoundPath ?? currentPage}
              onGoHome={() => navigate('home')}
            >
              <Suspense fallback={<PageLoadingFallback />}>
                {renderPage()}
              </Suspense>
            </ErrorBoundary>
          </main>

          <Footer
            lang={lang}
            currentPage={notFoundPath ? 'home' : currentPage}
            t={t}
            onNavigate={navigate}
            onChangeLanguage={changeLanguage}
          />
        </div>
      </RouteProvider>
    </ErrorBoundary>
  );
}
