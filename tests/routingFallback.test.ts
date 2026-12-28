import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  VALID_LANGUAGES,
  VALID_PAGES,
  buildAbsoluteUrl,
  buildHashUrl,
  buildRoutePath,
  getCachedLocaleBundle,
  getEnglishFallbackBundle,
  getSavedLanguage,
  loadLocaleBundle,
  parseHashRoute,
  parseLegacyHashRoute,
  parseLocationRoute,
  saveLanguage,
} from '../src/i18n';
import { shouldInterceptClick } from '../src/lib/routing';

function stubBrowser(hash: string, initialStorage: Record<string, string> = {}) {
  const store = new Map(Object.entries(initialStorage));
  vi.stubGlobal('window', { location: { hash } });
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => {
      store.set(key, value);
    },
  });
  return store;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('locale fallback and History API routing helpers', () => {
  it('provides synchronous English fallback bundle with complete sub-bundles', () => {
    const fallback = getEnglishFallbackBundle();
    expect(fallback.lang).toBe('en');
    expect(fallback.t.meta.siteName).toBeTruthy();
    expect(fallback.phase5).toBeTruthy();
    expect(fallback.phase7.workbench.species.dairy_cattle).toBeTruthy();
    expect(getCachedLocaleBundle('en')).toEqual(fallback);
  });

  it('dynamically loads and caches non-English locale bundles with deduplication', async () => {
    const first = loadLocaleBundle('fr');
    const second = loadLocaleBundle('fr');
    expect(first).toBe(second);

    const resolved = await first;
    expect(resolved.lang).toBe('fr');
    expect(resolved.phase7.workbench.temporalMonths).toHaveLength(12);
    expect(getCachedLocaleBundle('fr')?.lang).toBe('fr');
  });

  it('builds canonical no-trailing-slash paths and absolute URLs for all 70 routes', () => {
    expect(VALID_LANGUAGES).toHaveLength(7);
    expect(VALID_PAGES).toHaveLength(10);

    expect(buildRoutePath('en', 'home')).toBe('/en');
    expect(buildRoutePath('fr', 'platform')).toBe('/fr/platform');
    expect(buildRoutePath('de', 'about')).toBe('/de/about');
    expect(buildRoutePath('it', 'founder')).toBe('/it/founder');
    expect(buildRoutePath('ar', 'science-technology')).toBe('/ar/science-technology');
    expect(buildRoutePath('zh', 'international')).toBe('/zh/international');

    expect(buildAbsoluteUrl('https://filalinutri.vercel.app/', 'fr', 'founder')).toBe(
      'https://filalinutri.vercel.app/fr/founder'
    );
    expect(buildAbsoluteUrl('https://filalinutri.vercel.app', 'en', 'home')).toBe(
      'https://filalinutri.vercel.app/en'
    );

    const uniquePaths = new Set<string>();
    for (const lang of VALID_LANGUAGES) {
      for (const page of VALID_PAGES) {
        const p = buildRoutePath(lang, page);
        expect(p.endsWith('/')).toBe(false);
        uniquePaths.add(p);
      }
    }
    expect(uniquePaths.size).toBe(70);
  });

  it('resolves clean History API paths, trailing-slash normalization, and page-only shortcuts', () => {
    expect(parseLocationRoute('/', '', 'en')).toEqual({
      kind: 'page',
      lang: 'en',
      page: 'home',
      replacePath: undefined,
    });

    expect(parseLocationRoute('/fr/platform', '', 'en')).toEqual({
      kind: 'page',
      lang: 'fr',
      page: 'platform',
      replacePath: undefined,
    });

    expect(parseLocationRoute('/fr/platform/', '', 'en')).toEqual({
      kind: 'page',
      lang: 'fr',
      page: 'platform',
      replacePath: '/fr/platform',
    });

    expect(parseLocationRoute('/de/home', '', 'en')).toEqual({
      kind: 'page',
      lang: 'de',
      page: 'home',
      replacePath: '/de',
    });

    expect(parseLocationRoute('/it/', '', 'en')).toEqual({
      kind: 'page',
      lang: 'it',
      page: 'home',
      replacePath: '/it',
    });

    expect(parseLocationRoute('/platform', '', 'es')).toEqual({
      kind: 'page',
      lang: 'es',
      page: 'platform',
      replacePath: '/es/platform',
    });
  });

  it('migrates legacy hash URLs cleanly and rejects unknown routes as not-found', () => {
    expect(parseLegacyHashRoute('#/fr/founder')).toEqual({ lang: 'fr', page: 'founder' });
    expect(parseLegacyHashRoute('#/platform', 'ar')).toEqual({ lang: 'ar', page: 'platform' });
    expect(parseLegacyHashRoute('#/invalid-lang/page')).toBeNull();

    expect(parseLocationRoute('/', '#/fr/founder', 'en')).toEqual({
      kind: 'page',
      lang: 'fr',
      page: 'founder',
      replacePath: '/fr/founder',
    });

    expect(parseLocationRoute('/', '#/ar/science-technology', 'en')).toEqual({
      kind: 'page',
      lang: 'ar',
      page: 'science-technology',
      replacePath: '/ar/science-technology',
    });

    expect(parseLocationRoute('/', '#/platform', 'en')).toEqual({
      kind: 'page',
      lang: 'en',
      page: 'platform',
      replacePath: '/en/platform',
    });

    expect(parseLocationRoute('/', '#/invalid/path', 'fr')).toEqual({
      kind: 'not-found',
      lang: 'fr',
      pathname: '#/invalid/path',
    });

    expect(parseLocationRoute('/unknown-route', '', 'en')).toEqual({
      kind: 'not-found',
      lang: 'en',
      pathname: '/unknown-route',
    });

    expect(parseLocationRoute('/ar/does-not-exist', '', 'en')).toEqual({
      kind: 'not-found',
      lang: 'ar',
      pathname: '/ar/does-not-exist',
    });

    expect(parseLocationRoute('/fr/platform/extra', '', 'en')).toEqual({
      kind: 'not-found',
      lang: 'fr',
      pathname: '/fr/platform/extra',
    });
  });

  it('only intercepts plain left-clicks for SPA History navigation', () => {
    const base = {
      button: 0,
      metaKey: false,
      ctrlKey: false,
      shiftKey: false,
      altKey: false,
      defaultPrevented: false,
    };
    expect(shouldInterceptClick(base)).toBe(true);
    expect(shouldInterceptClick({ ...base, button: 1 })).toBe(false);
    expect(shouldInterceptClick({ ...base, metaKey: true })).toBe(false);
    expect(shouldInterceptClick({ ...base, ctrlKey: true })).toBe(false);
    expect(shouldInterceptClick({ ...base, shiftKey: true })).toBe(false);
    expect(shouldInterceptClick({ ...base, altKey: true })).toBe(false);
    expect(shouldInterceptClick({ ...base, defaultPrevented: true })).toBe(false);
  });

  it('keeps legacy hash helpers working for compatibility', () => {
    expect(buildHashUrl('en', 'home')).toBe('#/en');
    expect(buildHashUrl('fr', 'founder')).toBe('#/fr/founder');
    expect(buildHashUrl('ar', 'science-technology')).toBe('#/ar/science-technology');

    stubBrowser('#/ar/science-technology');
    expect(parseHashRoute()).toEqual({ lang: 'ar', page: 'science-technology' });

    stubBrowser('#/de/unknown-section');
    expect(parseHashRoute()).toBeNull();

    stubBrowser('#/platform', { filalinutri_lang: 'es' });
    expect(parseHashRoute()).toEqual({ lang: 'es', page: 'platform' });

    stubBrowser('#/invalid-lang/page');
    expect(parseHashRoute()).toBeNull();

    stubBrowser('');
    expect(parseHashRoute()).toBeNull();
  });

  it('saves and recovers valid language preferences with English fallback', () => {
    const store = stubBrowser('', { filalinutri_lang: 'xx' });
    expect(getSavedLanguage()).toBe('en');

    saveLanguage('zh');
    expect(store.get('filalinutri_lang')).toBe('zh');
    expect(getSavedLanguage()).toBe('zh');

    vi.stubGlobal('localStorage', {
      getItem: () => {
        throw new Error('storage blocked');
      },
      setItem: () => {
        throw new Error('storage blocked');
      },
    });
    expect(getSavedLanguage()).toBe('en');
    expect(() => saveLanguage('fr')).not.toThrow();
  });
});
