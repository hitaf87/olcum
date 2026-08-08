import { defineConfig } from 'astro/config';

/** Okuma süresi için kaba kelime sayımı — frontmatter'a `kelime` olarak eklenir. */
function kelimeSay() {
  return function (agac, dosya) {
    const metin = String(dosya.value ?? '');
    const govde = metin.replace(/^---[\s\S]*?---/, '');
    dosya.data.astro.frontmatter.kelime = govde.split(/\s+/).filter(Boolean).length;
  };
}

export default defineConfig({
  site: 'https://example.com', // alan adı alınınca değiştir
  markdown: {
    remarkPlugins: [kelimeSay],
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
});
