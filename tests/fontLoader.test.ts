import { afterEach, describe, expect, it, vi } from 'vitest';
import { ensureScriptFont, REGIONAL_FONT_STYLESHEETS } from '../src/lib/fontLoader';

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('conditional regional font loader', () => {
  it('defines stylesheet URLs only for non-Latin regional scripts', () => {
    expect(REGIONAL_FONT_STYLESHEETS.ar).toContain('Noto+Sans+Arabic');
    expect(REGIONAL_FONT_STYLESHEETS.zh).toContain('Noto+Sans+SC');
    expect(REGIONAL_FONT_STYLESHEETS.en).toBeUndefined();
    expect(REGIONAL_FONT_STYLESHEETS.fr).toBeUndefined();
    expect(REGIONAL_FONT_STYLESHEETS.es).toBeUndefined();
    expect(REGIONAL_FONT_STYLESHEETS.de).toBeUndefined();
    expect(REGIONAL_FONT_STYLESHEETS.it).toBeUndefined();
  });

  it('injects regional font stylesheet once per language and ignores Latin locales', () => {
    const appended: Array<{ rel: string; href: string; attrs: Record<string, string> }> = [];
    const registry = new Map<string, unknown>();

    vi.stubGlobal('document', {
      head: {
        querySelector: (selector: string) => registry.get(selector) ?? null,
        appendChild: (node: { rel: string; href: string; attrs: Record<string, string> }) => {
          appended.push(node);
          const fontKey = node.attrs['data-filalinutri-font'];
          registry.set(`link[data-filalinutri-font="${fontKey}"]`, node);
        },
      },
      createElement: () => {
        const node = {
          rel: '',
          href: '',
          attrs: {} as Record<string, string>,
          setAttribute(key: string, value: string) {
            node.attrs[key] = value;
          },
        };
        return node;
      },
    });

    ensureScriptFont('en');
    ensureScriptFont('fr');
    expect(appended).toHaveLength(0);

    ensureScriptFont('ar');
    ensureScriptFont('ar');
    expect(appended).toHaveLength(1);
    expect(appended[0].href).toBe(REGIONAL_FONT_STYLESHEETS.ar);
    expect(appended[0].rel).toBe('stylesheet');

    ensureScriptFont('zh');
    ensureScriptFont('zh');
    expect(appended).toHaveLength(2);
    expect(appended[1].href).toBe(REGIONAL_FONT_STYLESHEETS.zh);
  });
});
