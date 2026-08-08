import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';
import { diller, metin, type Dil } from '../../i18n/ui';

export async function getStaticPaths() {
  return Object.keys(diller).map((dil) => ({ params: { dil } }));
}

export const GET: APIRoute = async ({ params, site }) => {
  const dil = params.dil as Dil;
  const yazilar = await getCollection(
    'yazilar',
    ({ id, data }) => id.startsWith(`${dil}/`) && !data.taslak
  );
  yazilar.sort((a, b) => b.data.tarih.valueOf() - a.data.tarih.valueOf());

  const taban = import.meta.env.BASE_URL.replace(/\/+$/, '');

  return rss({
    title: `${metin[dil]['site.ad']} — ${metin[dil]['site.slogan']}`,
    description: metin[dil]['site.aciklama'],
    // Kanal adresi taban yolunu ve dili içermeli.
    site: new URL(`${taban}/${dil}/`, site!).href,
    trailingSlash: true,
    items: yazilar.map((y) => ({
      title: y.data.baslik,
      description: y.data.ozet,
      pubDate: y.data.tarih,
      link: `${taban}/${y.id}/`,
    })),
    customData: `<language>${dil === 'tr' ? 'tr-TR' : 'en'}</language>`,
  });
};
