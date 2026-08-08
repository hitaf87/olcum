import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

/** Okuma süresi için kaba kelime sayımı — frontmatter'a `kelime` olarak eklenir. */
function kelimeSay() {
  return function (agac, dosya) {
    const metin = String(dosya.value ?? '');
    const govde = metin.replace(/^---[\s\S]*?---/, '');
    dosya.data.astro.frontmatter.kelime = govde.split(/\s+/).filter(Boolean).length;
  };
}

// Kendi alan adına geçildiğinde: SITE_BASE='/' ve SITE_URL='https://alanadi.com'
const SITE = process.env.SITE_URL ?? 'https://hitaf87.github.io';
const TABAN = process.env.SITE_BASE ?? '/olcum';

export default defineConfig({
  site: SITE,
  base: TABAN,
  trailingSlash: 'always',
  integrations: [
    mdx(),
    sitemap({
      i18n: { defaultLocale: 'tr', locales: { tr: 'tr-TR', en: 'en' } },
      filter: (sayfa) => !sayfa.includes('/404'),
    }),
  ],
  markdown: {
    remarkPlugins: [kelimeSay],
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
});
