import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'node:url';
import {defineConfig} from 'vite';

const rootDir = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig(() => {
  return {
    base: '/',
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(rootDir, 'dist');
          const srcAssets = path.resolve(rootDir, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }

          // Generate production sitemap.xml and robots.txt Sitemap directive ONLY when
          // VITE_SITE_URL is explicitly configured (so no unowned domain is ever emitted).
          const siteUrl = (process.env.VITE_SITE_URL || '').trim().replace(/\/+$/, '');
          if (fs.existsSync(distDir) && /^https?:\/\//i.test(siteUrl)) {
            const langs = ['en', 'fr', 'es', 'ar', 'zh'];
            const pages = [
              'about',
              'platform',
              'livestock',
              'nutrition',
              'crops-forage',
              'science-technology',
              'international',
              'founder',
              'contact',
            ];
            const urls: string[] = [
              `  <url>\n    <loc>${siteUrl}/</loc>\n    <priority>1.0</priority>\n  </url>`,
            ];
            for (const l of langs) {
              urls.push(
                `  <url>\n    <loc>${siteUrl}/${l}</loc>\n    <priority>0.9</priority>\n  </url>`
              );
              for (const p of pages) {
                urls.push(
                  `  <url>\n    <loc>${siteUrl}/${l}/${p}</loc>\n    <priority>0.8</priority>\n  </url>`
                );
              }
            }
            const sitemapContent =
              `<?xml version="1.0" encoding="UTF-8"?>\n` +
              `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
              `${urls.join('\n')}\n` +
              `</urlset>\n`;
            fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapContent, 'utf8');

            const robotsPath = path.join(distDir, 'robots.txt');
            const baseRobots = fs.existsSync(robotsPath)
              ? fs.readFileSync(robotsPath, 'utf8').trimEnd()
              : 'User-agent: *\nAllow: /';
            fs.writeFileSync(
              robotsPath,
              `${baseRobots}\nSitemap: ${siteUrl}/sitemap.xml\n`,
              'utf8'
            );
          }
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(rootDir, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
