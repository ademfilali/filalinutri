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
            const collectFiles = (dir: string): string[] => {
              const entries: string[] = [];
              for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
                const full = path.join(dir, entry.name);
                if (entry.isDirectory()) {
                  entries.push(...collectFiles(full));
                } else {
                  entries.push(full);
                }
              }
              return entries;
            };
            const sourceRoots = [
              ...collectFiles(path.resolve(rootDir, 'src')).filter(
                (file) => /\.(ts|tsx|css)$/i.test(file)
              ),
              path.resolve(rootDir, 'index.html'),
            ].filter((file) => fs.existsSync(file));
            const referenceText = sourceRoots
              .map((file) => fs.readFileSync(file, 'utf8'))
              .join('\n');

            for (const assetFile of collectFiles(srcAssets)) {
              const relFromRoot = path.relative(rootDir, assetFile).replace(/\\/g, '/');
              const baseName = path.basename(assetFile);
              if (referenceText.includes(relFromRoot) || referenceText.includes(baseName)) {
                const target = path.join(distAssets, path.relative(srcAssets, assetFile));
                fs.mkdirSync(path.dirname(target), {recursive: true});
                fs.copyFileSync(assetFile, target);
              }
            }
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
