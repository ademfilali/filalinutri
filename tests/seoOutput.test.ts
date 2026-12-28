import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  buildRobotsTxt,
  buildSitemapXml,
  buildStructuredData,
  outputPathForRoute,
  renderLocalizedHtml,
  renderNotFoundHtml,
} from '../scripts/seoCore';
import { ar } from '../src/i18n/ar';
import { de } from '../src/i18n/de';
import { en } from '../src/i18n/en';
import { es } from '../src/i18n/es';
import { fr } from '../src/i18n/fr';
import { it as itBundle } from '../src/i18n/it';
import type { TranslationBundle } from '../src/i18n/types';
import { zh } from '../src/i18n/zh';
import { HREFLANG_CODES, OG_LOCALES, VALID_LANGUAGES, VALID_PAGES } from '../src/lib/routing';
import type { LanguageCode } from '../src/types';

const BUNDLES: Record<LanguageCode, TranslationBundle> = {
  en,
  fr,
  es,
  ar,
  zh,
  de,
  it: itBundle,
};

const SITE_URL = 'https://filalinutri.vercel.app';
const TEMPLATE = `<!doctype html>
<html lang="en" dir="ltr">
  <head>
    <meta charset="UTF-8" />
    <title>Placeholder</title>
    <meta name="description" content="Placeholder" />
    <link rel="icon" type="image/png" href="/assets/brand/filalinutri-mark-light.png" />
  </head>
  <body><div id="root"></div><script type="module" src="/assets/app.js"></script></body>
</html>`;

describe('localized SEO metadata and static shell generation', () => {
  it('maintains 70 unique titles (<= 65 chars) and 70 unique descriptions (<= 165 chars)', () => {
    const titles = new Set<string>();
    const descriptions = new Set<string>();

    for (const lang of VALID_LANGUAGES) {
      const bundle = BUNDLES[lang];
      for (const page of VALID_PAGES) {
        const meta = bundle.meta.pages[page];
        expect(meta.title.length, `${lang}/${page} title: ${meta.title}`).toBeLessThanOrEqual(65);
        expect(meta.description.length, `${lang}/${page} desc: ${meta.description}`).toBeLessThanOrEqual(165);
        expect(meta.title.length).toBeGreaterThan(10);
        expect(meta.description.length).toBeGreaterThan(30);
        titles.add(meta.title);
        descriptions.add(meta.description);
      }
    }

    expect(titles.size).toBe(70);
    expect(descriptions.size).toBe(70);
  });

  it('renders route-specific HTML head tags, RTL/lang, reciprocal hreflang, and factual JSON-LD', () => {
    const arHtml = renderLocalizedHtml(TEMPLATE, 'ar', 'science-technology', ar, SITE_URL);
    expect(arHtml).toContain('<html lang="ar" dir="rtl">');
    expect(arHtml).toContain(`<link rel="canonical" href="${SITE_URL}/ar/science-technology" />`);
    expect(arHtml).toContain(`<meta property="og:locale" content="${OG_LOCALES.ar}" />`);
    expect(arHtml).toContain(`<meta property="og:url" content="${SITE_URL}/ar/science-technology" />`);
    expect(arHtml).toContain('<meta name="robots" content="index, follow" />');
    for (const code of VALID_LANGUAGES) {
      const expectedPath = code === 'en' ? '/en/science-technology' : `/${code}/science-technology`;
      expect(arHtml).toContain(
        `<link rel="alternate" hreflang="${HREFLANG_CODES[code]}" href="${SITE_URL}${expectedPath}"`
      );
    }
    expect(arHtml).toContain(
      `<link rel="alternate" hreflang="x-default" href="${SITE_URL}/en/science-technology"`
    );

    const jsonLdMatch = arHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    expect(jsonLdMatch).not.toBeNull();
    const parsed = JSON.parse(jsonLdMatch![1]) as { '@graph': Record<string, unknown>[] };
    const types = parsed['@graph'].map((n) => n['@type']);
    expect(types).toContain('Organization');
    expect(types).toContain('WebSite');
    expect(types).toContain('WebPage');
    expect(types).toContain('SoftwareApplication');
    expect(jsonLdMatch![1]).not.toMatch(/aggregateRating|reviewRating|Offer/i);

    const zhHtml = renderLocalizedHtml(TEMPLATE, 'zh', 'home', zh, SITE_URL);
    expect(zhHtml).toContain('<html lang="zh-Hans" dir="ltr">');
    expect(zhHtml).toContain(`<link rel="canonical" href="${SITE_URL}/zh" />`);

    const founderLd = buildStructuredData('fr', 'founder', fr, SITE_URL) as {
      '@graph': Record<string, unknown>[];
    };
    expect(founderLd['@graph'].some((n) => n['@type'] === 'Person')).toBe(true);
  });

  it('renders 404.html with noindex/nofollow, zero inline executable scripts, and no canonical/hreflang', () => {
    const html = renderNotFoundHtml(TEMPLATE, SITE_URL);
    expect(html).toContain('<meta name="robots" content="noindex, nofollow" />');
    expect(html).toContain('<title>404 — Page Not Found | FILALINUTRI</title>');
    expect(html).not.toContain('rel="canonical"');
    expect(html).not.toContain('hreflang=');
    expect(html).not.toContain('application/ld+json');

    const inlineScripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)].filter(
      (m) => !/\bsrc=/.test(m[1]) && m[2].trim().length > 0
    );
    expect(inlineScripts).toHaveLength(0);
  });

  it('generates sitemap.xml with exactly 70 URLs, reciprocal hreflang, x-default, and no trailing slashes', () => {
    const xml = buildSitemapXml(SITE_URL);
    expect(xml).toContain('xmlns:xhtml="http://www.w3.org/1999/xhtml"');

    const locs = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
    expect(locs).toHaveLength(70);
    expect(new Set(locs).size).toBe(70);
    for (const loc of locs) {
      expect(loc.startsWith(`${SITE_URL}/`)).toBe(true);
      expect(loc.endsWith('/')).toBe(false);
    }

    const urlBlocks = xml.match(/<url>[\s\S]*?<\/url>/g) ?? [];
    expect(urlBlocks).toHaveLength(70);
    for (const block of urlBlocks) {
      expect(block.match(/<xhtml:link\b/g)?.length).toBe(8); // 7 langs + x-default
      expect(block).toContain('hreflang="x-default"');
    }
  });

  it('builds robots.txt idempotently with exactly one Sitemap directive', () => {
    const once = buildRobotsTxt('User-agent: *\nAllow: /\n', SITE_URL);
    const twice = buildRobotsTxt(once, SITE_URL);
    expect(twice).toBe(once);
    const sitemapLines = once.split('\n').filter((line) => /^Sitemap:/i.test(line));
    expect(sitemapLines).toEqual([`Sitemap: ${SITE_URL}/sitemap.xml`]);

    const withoutUrl = buildRobotsTxt(once, '');
    expect(withoutUrl).not.toContain('Sitemap:');
  });

  it('verifies generated dist/ SEO artifacts when present on disk', () => {
    const distDir = path.resolve(process.cwd(), 'dist');
    const sitemapPath = path.join(distDir, 'sitemap.xml');
    if (!fs.existsSync(sitemapPath)) {
      return;
    }

    for (const lang of VALID_LANGUAGES) {
      for (const page of VALID_PAGES) {
        const filePath = path.join(distDir, outputPathForRoute(lang, page));
        expect(fs.existsSync(filePath), `Missing ${filePath}`).toBe(true);
      }
    }

    const sitemap = fs.readFileSync(sitemapPath, 'utf8');
    expect((sitemap.match(/<url>/g) ?? []).length).toBe(70);

    const robots = fs.readFileSync(path.join(distDir, 'robots.txt'), 'utf8');
    expect(robots.split('\n').filter((l) => /^Sitemap:/i.test(l))).toHaveLength(1);

    const html404 = fs.readFileSync(path.join(distDir, '404.html'), 'utf8');
    expect(html404).toContain('noindex, nofollow');
  });
});
