export const diller = { tr: 'Türkçe', en: 'English' } as const;
export const varsayilanDil: Dil = 'tr';
export type Dil = keyof typeof diller;

export const metin = {
  tr: {
    'site.ad': 'Ölçüm',
    'site.slogan': 'İddia değil, ölçüm.',
    'site.aciklama':
      'Popüler borsa göstergeleri ve stratejileri gerçek veriyle test ediliyor. Komisyon dahil, örneklem dışı doğrulamalı.',
    'nav.yazilar': 'Ölçümler',
    'nav.yontem': 'Yöntem',
    'nav.hakkinda': 'Hakkında',
    'ana.baslik': 'Herkes iddia yayınlıyor. Biz ölçüyoruz.',
    'ana.giris':
      'TradingView’da 200.000’den fazla gösterge var ve neredeyse hiçbirinin tanıtımında komisyon hesaba katılmıyor. Burada her gösterge 101 coin ve 1 yıllık veriyle test ediliyor: eşiklerin seçildiği veri seti ayrı, doğrulamanın yapıldığı veri seti ayrı.',
    'ana.sonYazilar': 'Ölçümler',
    'ana.hepsi': 'Tüm ölçümler',
    'yazi.okuma': 'dk okuma',
    'yazi.tarih': 'Yayın',
    'yazi.veri': 'Veri',
    'yazi.ozet': 'Özet',
    'yazi.geri': 'Tüm ölçümler',
    'uyari.baslik': 'Yatırım tavsiyesi değildir',
    'uyari.metin':
      'Buradaki içerik eğitim ve araştırma amaçlıdır; alım-satım tavsiyesi, hedef fiyat veya kişiye özel yönlendirme içermez. Geçmiş ölçümler gelecek getiriyi göstermez.',
    'altbilgi.hak': 'Her ölçüm ham veriyle yeniden üretilebilir.',
    'dil.gec': 'English',
  },
  en: {
    'site.ad': 'Measured',
    'site.slogan': 'Measurement, not claims.',
    'site.aciklama':
      'Popular trading indicators and strategies tested on real data. Costs included, out-of-sample validated.',
    'nav.yazilar': 'Studies',
    'nav.yontem': 'Method',
    'nav.hakkinda': 'About',
    'ana.baslik': 'Everyone publishes claims. We publish measurements.',
    'ana.giris':
      'TradingView hosts over 200,000 indicators, and almost none of their marketing accounts for trading costs. Here every indicator is tested on 101 coins over one year: thresholds are chosen on one dataset and validated on another.',
    'ana.sonYazilar': 'Studies',
    'ana.hepsi': 'All studies',
    'yazi.okuma': 'min read',
    'yazi.tarih': 'Published',
    'yazi.veri': 'Data',
    'yazi.ozet': 'Summary',
    'yazi.geri': 'All studies',
    'uyari.baslik': 'Not investment advice',
    'uyari.metin':
      'This content is educational and research material. It contains no buy/sell recommendations, price targets, or personalised guidance. Past measurements do not indicate future returns.',
    'altbilgi.hak': 'Every measurement is reproducible from raw data.',
    'dil.gec': 'Türkçe',
  },
} as const;

type Anahtar = keyof (typeof metin)['tr'];

export function t(dil: Dil) {
  return (anahtar: Anahtar): string =>
    (metin[dil] as Record<string, string>)[anahtar] ?? metin.tr[anahtar];
}

/** Dağıtım taban yolu ('/olcum' ya da kendi alan adında '/'). */
function taban(): string {
  return import.meta.env.BASE_URL.replace(/\/+$/, '');
}

/**
 * Dil önekli yol üretir; başına dağıtım tabanını ekler.
 * GitHub Pages proje deposunda site /olcum/ altında yayınlanıyor.
 * Kendi alan adına geçilince BASE_URL '/' olur ve burası kendiliğinden düzelir.
 */
export function yol(dil: Dil, ...parcalar: string[]): string {
  return taban() + '/' + [dil, ...parcalar.filter(Boolean)].join('/') + '/';
}

/** Koleksiyon id'sinden ('tr/slug') tam bağlantı üretir. */
export function yaziYolu(id: string): string {
  return `${taban()}/${id}/`;
}
