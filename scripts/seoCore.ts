import type { TranslationBundle } from '../src/i18n/types';
import {
  HREFLANG_CODES,
  OG_LOCALES,
  VALID_LANGUAGES,
  VALID_PAGES,
  buildAbsoluteUrl,
  buildRoutePath,
} from '../src/lib/routing';
import type { LanguageCode, PageId } from '../src/types';

export const OG_IMAGE_PATH = '/assets/media/dairy-barn-ventilation-aisle.jpg';

const FOUNDER_SAME_AS = [
  'https://ademfilali.github.io/en/',
  'https://ademfilali.github.io/zh-hans/',
  'https://www.linkedin.com/in/adem-filali-ing',
];

const LANG_DIRS: Record<LanguageCode, 'ltr' | 'rtl'> = {
  en: 'ltr',
  fr: 'ltr',
  es: 'ltr',
  ar: 'rtl',
  zh: 'ltr',
  de: 'ltr',
  it: 'ltr',
};

export function normalizeSiteUrl(raw?: string): string {
  const trimmed = (raw || '').trim().replace(/\/+$/, '');
  return /^https?:\/\//i.test(trimmed) ? trimmed : '';
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

function stripManagedHeadTags(templateHtml: string): string {
  return templateHtml
    .replace(/<html\b[^>]*>/i, '__HTML_OPEN__')
    .replace(/<title>[\s\S]*?<\/title>\s*/gi, '')
    .replace(/<meta\s+name="(?:description|robots)"[^>]*\/?>\s*/gi, '')
    .replace(/<link\s+rel="canonical"[^>]*\/?>\s*/gi, '')
    .replace(/<link\s+rel="alternate"\s+hreflang="[^"]*"[^>]*\/?>\s*/gi, '')
    .replace(/<meta\s+property="og:(?:title|description|url|locale|locale:alternate|image)"[^>]*\/?>\s*/gi, '')
    .replace(/<meta\s+name="twitter:(?:title|description|image)"[^>]*\/?>\s*/gi, '')
    .replace(/<script\s+type="application\/ld\+json">[\s\S]*?<\/script>\s*/gi, '')
    .replace(/<!--\s*(?:Open Graph|Twitter \/ X|Structured Data)\s*-->\s*/gi, '');
}

export function buildStructuredData(
  lang: LanguageCode,
  page: PageId,
  bundle: TranslationBundle,
  siteUrl: string
): Record<string, unknown> {
  const pageSeo = bundle.meta.pages[page];
  const inLanguage = HREFLANG_CODES[lang];
  const canonicalUrl = siteUrl ? buildAbsoluteUrl(siteUrl, lang, page) : '';
  const orgId = siteUrl ? `${siteUrl}/#organization` : undefined;
  const websiteId = siteUrl ? `${siteUrl}/#website` : undefined;
  const founderId = siteUrl ? `${siteUrl}/#person-adem-filali` : undefined;

  const founderNode: Record<string, unknown> = {
    '@type': 'Person',
    ...(founderId ? { '@id': founderId } : {}),
    name: 'Adem Filali',
    jobTitle: 'Agricultural Engineer | Founder of FilaliNutri',
    sameAs: FOUNDER_SAME_AS,
  };

  const organizationNode: Record<string, unknown> = {
    '@type': 'Organization',
    ...(orgId ? { '@id': orgId } : {}),
    name: bundle.meta.siteName,
    ...(siteUrl ? { url: `${siteUrl}/en` } : {}),
    description: bundle.meta.positioning,
    logo: siteUrl ? `${siteUrl}/assets/brand/filalinutri-mark-light.png` : '/assets/brand/filalinutri-mark-light.png',
    founder: founderNode,
    email: 'filali.adem@ihec.ucar.tn',
    telephone: '+21624853788',
  };

  const websiteNode: Record<string, unknown> = {
    '@type': 'WebSite',
    ...(websiteId ? { '@id': websiteId } : {}),
    name: bundle.meta.siteName,
    ...(siteUrl ? { url: `${siteUrl}/${lang}` } : {}),
    description: bundle.meta.tagline,
    inLanguage,
    ...(orgId ? { publisher: { '@id': orgId } } : {}),
  };

  const webPageNode: Record<string, unknown> = {
    '@type': 'WebPage',
    ...(canonicalUrl ? { '@id': `${canonicalUrl}#webpage`, url: canonicalUrl } : {}),
    name: pageSeo.title,
    description: pageSeo.description,
    inLanguage,
    ...(websiteId ? { isPartOf: { '@id': websiteId } } : {}),
    ...(orgId ? { about: { '@id': orgId } } : {}),
  };

  const graph: Record<string, unknown>[] = [organizationNode, websiteNode, webPageNode];

  const softwarePages: readonly PageId[] = [
    'home',
    'platform',
    'livestock',
    'nutrition',
    'crops-forage',
    'science-technology',
  ];
  if (softwarePages.includes(page)) {
    graph.push({
      '@type': 'SoftwareApplication',
      name: 'FILALINUTRI Platform',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web, Offline-First Desktop',
      ...(siteUrl ? { url: buildAbsoluteUrl(siteUrl, lang, 'platform') } : {}),
      description: bundle.meta.pages.platform.description,
      inLanguage,
    });
  }

  if (page === 'founder') {
    graph.push({
      ...founderNode,
      ...(canonicalUrl ? { url: canonicalUrl } : {}),
      description: bundle.meta.pages.founder.description,
      worksFor: orgId ? { '@id': orgId } : { '@type': 'Organization', name: bundle.meta.siteName },
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function renderLocalizedHtml(
  templateHtml: string,
  lang: LanguageCode,
  page: PageId,
  bundle: TranslationBundle,
  rawSiteUrl: string
): string {
  const siteUrl = normalizeSiteUrl(rawSiteUrl);
  const pageSeo = bundle.meta.pages[page];
  const htmlLang = HREFLANG_CODES[lang];
  const dir = LANG_DIRS[lang];
  const ogImageUrl = siteUrl ? `${siteUrl}${OG_IMAGE_PATH}` : OG_IMAGE_PATH;
  const canonicalUrl = siteUrl ? buildAbsoluteUrl(siteUrl, lang, page) : '';

  const tags: string[] = [
    `<title>${escapeHtml(pageSeo.title)}</title>`,
    `<meta name="description" content="${escapeHtml(pageSeo.description)}" />`,
    `<meta name="robots" content="index, follow" />`,
  ];

  if (canonicalUrl) {
    tags.push(`<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`);
    for (const altLang of VALID_LANGUAGES) {
      tags.push(
        `<link rel="alternate" hreflang="${HREFLANG_CODES[altLang]}" href="${escapeHtml(
          buildAbsoluteUrl(siteUrl, altLang, page)
        )}" data-filalinutri-hreflang="${altLang}" />`
      );
    }
    tags.push(
      `<link rel="alternate" hreflang="x-default" href="${escapeHtml(
        buildAbsoluteUrl(siteUrl, 'en', page)
      )}" data-filalinutri-hreflang="x-default" />`
    );
  }

  tags.push(
    `<meta property="og:title" content="${escapeHtml(pageSeo.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(pageSeo.description)}" />`,
    `<meta property="og:locale" content="${OG_LOCALES[lang]}" />`
  );

  for (const altLang of VALID_LANGUAGES) {
    if (altLang === lang) continue;
    tags.push(`<meta property="og:locale:alternate" content="${OG_LOCALES[altLang]}" />`);
  }

  if (canonicalUrl) {
    tags.push(`<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`);
  }
  tags.push(
    `<meta property="og:image" content="${escapeHtml(ogImageUrl)}" />`,
    `<meta name="twitter:title" content="${escapeHtml(pageSeo.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(pageSeo.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(ogImageUrl)}" />`
  );

  const jsonLd = buildStructuredData(lang, page, bundle, siteUrl);
  tags.push(`<script type="application/ld+json">${serializeJsonLd(jsonLd)}</script>`);

  const stripped = stripManagedHeadTags(templateHtml).replace(
    '__HTML_OPEN__',
    `<html lang="${htmlLang}" dir="${dir}">`
  );

  const headCloseIdx = stripped.indexOf('</head>');
  if (headCloseIdx === -1) {
    throw new Error('Template HTML is missing closing </head> tag.');
  }

  const indentedTags = tags.map((line) => `    ${line}`).join('\n');
  return `${stripped.slice(0, headCloseIdx)}${indentedTags}\n  ${stripped.slice(headCloseIdx)}`;
}

export function renderNotFoundHtml(templateHtml: string, rawSiteUrl: string): string {
  const siteUrl = normalizeSiteUrl(rawSiteUrl);
  const ogImageUrl = siteUrl ? `${siteUrl}${OG_IMAGE_PATH}` : OG_IMAGE_PATH;
  const title = '404 — Page Not Found | FILALINUTRI';
  const description = 'The requested FILALINUTRI page could not be found.';

  const tags: string[] = [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}" />`,
    `<meta name="robots" content="noindex, nofollow" />`,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    `<meta property="og:locale" content="${OG_LOCALES.en}" />`,
    `<meta property="og:image" content="${escapeHtml(ogImageUrl)}" />`,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(ogImageUrl)}" />`,
  ];

  const stripped = stripManagedHeadTags(templateHtml).replace(
    '__HTML_OPEN__',
    '<html lang="en" dir="ltr">'
  );

  const headCloseIdx = stripped.indexOf('</head>');
  if (headCloseIdx === -1) {
    throw new Error('Template HTML is missing closing </head> tag.');
  }

  const indentedTags = tags.map((line) => `    ${line}`).join('\n');
  return `${stripped.slice(0, headCloseIdx)}${indentedTags}\n  ${stripped.slice(headCloseIdx)}`;
}

export function buildSitemapXml(rawSiteUrl: string): string {
  const siteUrl = normalizeSiteUrl(rawSiteUrl);
  if (!siteUrl) {
    throw new Error('A valid http(s) VITE_SITE_URL is required to build sitemap.xml.');
  }

  const entries: string[] = [];
  for (const lang of VALID_LANGUAGES) {
    for (const page of VALID_PAGES) {
      const loc = `${siteUrl}${buildRoutePath(lang, page)}`;
      const priority = page === 'home' ? (lang === 'en' ? '1.0' : '0.9') : '0.8';
      const alternates = VALID_LANGUAGES.map(
        (altLang) =>
          `    <xhtml:link rel="alternate" hreflang="${HREFLANG_CODES[altLang]}" href="${escapeXml(
            buildAbsoluteUrl(siteUrl, altLang, page)
          )}" />`
      );
      alternates.push(
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(
          buildAbsoluteUrl(siteUrl, 'en', page)
        )}" />`
      );

      entries.push(
        [
          '  <url>',
          `    <loc>${escapeXml(loc)}</loc>`,
          ...alternates,
          `    <priority>${priority}</priority>`,
          '  </url>',
        ].join('\n')
      );
    }
  }

  return (
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
    `${entries.join('\n')}\n` +
    `</urlset>\n`
  );
}

export function buildRobotsTxt(existingRobots: string, rawSiteUrl: string): string {
  const siteUrl = normalizeSiteUrl(rawSiteUrl);
  const cleanedLines = existingRobots
    .split(/\r?\n/)
    .map((line) => line.trimEnd())
    .filter((line) => !/^sitemap:/i.test(line.trim()));

  while (cleanedLines.length > 0 && cleanedLines[cleanedLines.length - 1] === '') {
    cleanedLines.pop();
  }

  const base = cleanedLines.length > 0 ? cleanedLines.join('\n') : 'User-agent: *\nAllow: /';
  if (!siteUrl) {
    return `${base}\n`;
  }
  return `${base}\n\nSitemap: ${siteUrl}/sitemap.xml\n`;
}

export function outputPathForRoute(lang: LanguageCode, page: PageId): string {
  return page === 'home' ? `${lang}.html` : pathJoinPosix(lang, `${page}.html`);
}

function pathJoinPosix(...parts: string[]): string {
  return parts.join('/');
}
