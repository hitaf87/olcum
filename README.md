# Ölçüm

Popüler borsa göstergelerinin gerçek veriyle test edildiği içerik sitesi.
İddia değil ölçüm: komisyon dahil, örneklem dışı doğrulamalı.

## Çalıştırma

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # dist/ altına statik çıktı
```

## Düzen

```
src/
  content/yazilar/<dil>/<slug>.md   ölçüm yazıları (tr/ ve en/)
  pages/[dil]/                      dil önekli sayfalar
  i18n/ui.ts                        arayüz metinleri, dil yardımcıları
  layouts/Base.astro                iskelet + yasal uyarı
  styles/global.css                 tema belirteçleri (açık/koyu)
veri/                               ölçüm çıktıları (ham sonuç dosyaları)
arac/                               ileride: geçmiş test motoru
```

## Yeni yazı eklemek

`src/content/yazilar/tr/<slug>.md` oluştur, frontmatter'ı doldur:

```yaml
---
baslik: "..."
ozet: "..."
tarih: 2026-08-08
veri: "101 coin · 1 yıl · 15dk"
kapsam: "Örneklem dışı doğrulamalı"
sonuc: "tek cümlelik sonuç"
esdeger: ingilizce-slug   # opsiyonel, dil değiştirici için
taslak: false             # true ise yayınlanmaz
---
```

İngilizce karşılığı `src/content/yazilar/en/<slug>.md` altına gider.

## Yasal

Site eğitim/araştırma içeriği yayınlar. Alım-satım tavsiyesi, hedef fiyat veya
kişiye özel yönlendirme **içermez** — bu sınır SPK mevzuatı gereği korunmalıdır
(SPKn m.109/2: izinsiz yatırım danışmanlığı). Uyarı metni `src/i18n/ui.ts`
içinde tanımlı ve her sayfada gösterilir.
