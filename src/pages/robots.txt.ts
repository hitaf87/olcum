import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  // BASE_URL taban yolunu içerir ('/olcum/'); site yalnızca kök alan adı.
  const taban = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const haritaAdresi = new URL(`${taban}/sitemap-index.xml`, site).href;
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${haritaAdresi}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
