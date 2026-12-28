import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ar } from '../src/i18n/ar';
import { de } from '../src/i18n/de';
import { en } from '../src/i18n/en';
import { es } from '../src/i18n/es';
import { fr } from '../src/i18n/fr';
import { it } from '../src/i18n/it';
import type { TranslationBundle } from '../src/i18n/types';
import { zh } from '../src/i18n/zh';
import { VALID_LANGUAGES, VALID_PAGES } from '../src/lib/routing';
import type { LanguageCode } from '../src/types';
import {
  buildRobotsTxt,
  buildSitemapXml,
  normalizeSiteUrl,
  outputPathForRoute,
  renderLocalizedHtml,
  renderNotFoundHtml,
} from './seoCore';

const BUNDLES: Record<LanguageCode, TranslationBundle> = {
  en,
  fr,
  es,
  ar,
  zh,
  de,
  it,
};

function main(): void {
  const rootDir = fileURLToPath(new URL('..', import.meta.url));
  const distDir = path.join(rootDir, 'dist');
  const indexHtmlPath = path.join(distDir, 'index.html');

  if (!fs.existsSync(indexHtmlPath)) {
    throw new Error(`Build output not found at ${indexHtmlPath}. Run vite build first.`);
  }

  const templateHtml = fs.readFileSync(indexHtmlPath, 'utf8');
  const siteUrl = normalizeSiteUrl(process.env.VITE_SITE_URL);

  // 1. Generate all 70 localized static HTML shells (dist/{lang}.html & dist/{lang}/{page}.html)
  // Using flat .html files avoids trailing-slash redirects under Vercel cleanUrls:true + trailingSlash:false.
  let generatedShells = 0;
  for (const lang of VALID_LANGUAGES) {
    const bundle = BUNDLES[lang];
    for (const page of VALID_PAGES) {
      const relativeOutput = outputPathForRoute(lang, page);
      const targetPath = path.join(distDir, relativeOutput);
      fs.mkdirSync(path.dirname(targetPath), { recursive: true });
      const html = renderLocalizedHtml(templateHtml, lang, page, bundle, siteUrl);
      fs.writeFileSync(targetPath, html, 'utf8');
      generatedShells += 1;
    }
  }

  // 2. Update root dist/index.html with English metadata pointing canonically to /en when VITE_SITE_URL is set
  const rootHtml = renderLocalizedHtml(templateHtml, 'en', 'home', BUNDLES.en, siteUrl);
  fs.writeFileSync(indexHtmlPath, rootHtml, 'utf8');

  // 3. Emit dist/404.html with full SPA bundle, noindex/nofollow, and zero inline script
  const notFoundHtml = renderNotFoundHtml(templateHtml, siteUrl);
  fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf8');

  // 4. Emit dist/sitemap.xml and idempotent single Sitemap directive in dist/robots.txt when VITE_SITE_URL is configured
  const robotsPath = path.join(distDir, 'robots.txt');
  const existingRobots = fs.existsSync(robotsPath)
    ? fs.readFileSync(robotsPath, 'utf8')
    : 'User-agent: *\nAllow: /';
  fs.writeFileSync(robotsPath, buildRobotsTxt(existingRobots, siteUrl), 'utf8');

  if (siteUrl) {
    const sitemapXml = buildSitemapXml(siteUrl);
    fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
    console.log(
      `[seo] Generated ${generatedShells} localized HTML shells, dist/index.html, dist/404.html, dist/sitemap.xml (70 URLs), and dist/robots.txt for ${siteUrl}.`
    );
  } else {
    console.log(
      `[seo] Generated ${generatedShells} localized HTML shells, dist/index.html, dist/404.html, and dist/robots.txt (VITE_SITE_URL not set; sitemap.xml skipped).`
    );
  }
}

main();
