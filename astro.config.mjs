import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

/** Okuma süresi için kaba kelime sayımı — frontmatter'a `kelime` olarak eklenir. */
function kelimeSay() {
  return function (agac, dosya) {
    const metin = String(dosya.value ?? '');
    const govde = metin.replace(/^---[\s\S]*?---/, '');
    dosya.data.astro.frontmatter.kelime = govde.split(/\s+/).filter(Boolean).length;
  };
}

// Kendi alan adına geçildiğinde: TABAN='/' ve SITE='https://alanadi.com'
const SITE = process.env.SITE_URL ?? 'https://hitaf87.github.io';
const TABAN = process.env.SITE_BASE ?? '/olcum';

export default defineConfig({
  site: SITE,
  base: TABAN,
  trailingSlash: 'always',
  integrations: [mdx()],
  markdown: {
    remarkPlugins: [kelimeSay],
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
});
