---
baslik: "Smart Money Concepts'i 101 coinde ölçtük: order block'ta alım yapmak zarar"
ozet: "TradingView'ın en popüler göstergelerinden biri. Üç mekanik iddiasını 2,1 milyon mumda test ettik. Biri doğru çıktı, biri sıfır, biri ters yönde anlamlı."
tarih: 2026-08-08
veri: "101 coin · 1 yıl · 15dk"
kapsam: "Örneklem dışı doğrulamalı"
sonuc: "3 iddiadan 1'i doğru"
---

Smart Money Concepts (SMC), TradingView'da bir dönem **1 numaraya çıkmış** bir gösterge ailesi. Temel iddiası şu: kurumsal oyuncular fiyatı belirli bölgelerden yönetir, bu bölgeler grafikte iz bırakır, siz de o izleri okuyup onlarla aynı yöne geçersiniz.

Çerçevenin çoğu parçası **öznel** — hangi mumun order block sayıldığı, hangi yapının "kırıldığı", bir boşluğun "yeterince büyük" olup olmadığı yorum gerektiriyor. Bu da onu test edilemez kılıyor: işlem tuttuysa yapıyı doğru okumuşsunuzdur, tutmadıysa geçersiz bir bölgeye girmişsinizdir.

Ama iki parçası **tam mekanik** ve öznellik olmadan kodlanabiliyor. Onları ölçtük.

<div class="kunye">
  <div><dt>Veri</dt><dd>101 USDT perpetual</dd></div>
  <div><dt>Dönem</dt><dd>1 yıl, 15 dakikalık</dd></div>
  <div><dt>Mum sayısı</dt><dd>2.145.000</dd></div>
  <div><dt>Maliyet</dt><dd>10 bp (gidiş-dönüş)</dd></div>
</div>

## Nasıl test ettik

Bu bölüm sıkıcı ama sonucun tamamı buna bağlı, o yüzden atlamayın.

**İki ayrı veri seti kullandık.** Eşikleri 30 coinde seçtik, sonra kuralı **değiştirmeden** hiç bakmadığımız 71 yeni coinde çalıştırdık. Bir kural yalnızca ikinci sette de ayakta kalırsa gerçek sayılır. Bu ayrımı yapmadan yapılan testler, gürültüyü bulgu sanmanın en yaygın yolu.

**Eşlenmiş kontrol grubu koyduk.** "FVG'lerin %86'sı doldurulur" cümlesi tek başına hiçbir şey söylemez — günde %2-5 oynayan bir piyasada, 43 baz puan aşağıdaki *herhangi* bir seviye zaten dokunulur. O yüzden her gerçek FVG için, aynı coinde rastgele bir bara aynı boyda **sahte** bir boşluk yerleştirip onun doldurulma oranını da ölçtük. Anlamlı olan, ikisi arasındaki fark.

**Güven aralıklarını gün bloklarıyla hesapladık.** Aynı gün onlarca coin birlikte sinyal veriyor; bunlar bağımsız gözlem değil, tek bir bahis. İşlemleri bağımsız sayan standart hata, gerçeğin 3-4 katı dar çıkıyor ve olmayan bulguları "anlamlı" gösteriyor.

**Maliyeti baştan düştük.** Binance vadeli işlemlerde taker komisyonu %0,05; gidiş-dönüş **10 baz puan**. TradingView'ın varsayılan komisyonu sıfırdır — tanıtımlarda gördüğünüz kazanma oranları bu 10 baz puanı hiç ödemez.

## İddia 1: "Fair Value Gap'ler doldurulur" — DOĞRU

Fair Value Gap, üç mumluk bir desen: 1. mumun yükseği 3. mumun alçağının altında kalırsa aradaki boşluk "adil işlem görmemiş" sayılır ve fiyatın geri dönüp doldurması beklenir.

<div class="tablo-kutu">

| | İç örnek (30 coin) | Dış örnek (71 coin) |
|---|---|---|
| Gerçek FVG alt kenarına dönüş | **%84,9** | **%86,1** |
| Eşlenmiş sahte seviye | %74,3 | %78,4 |
| **Fark** | **+10,6 puan** | **+7,7 puan** |
| Medyan dolum süresi | 5 bar | 5 bar |
| Olay sayısı | 39.911 | 108.551 |

</div>

<div class="bulgu">
<span class="etiket">Bulgu</span>
FVG seviyeleri, aynı uzaklıktaki rastgele seviyelerden **daha çok ziyaret ediliyor**. İki veri setinde de aynı yönde. Bu iddia ayakta.
</div>

Sebebi muhtemelen basit: FVG hızlı bir hareketten sonra oluşur, hızlı hareketler oynaklık kümelenmesi getirir, oynaklık yüksekken fiyat daha geniş bir aralığı tarar. Yani "kurumlar boşluğu doldurmaya geliyor" değil, "boşluk zaten hareketli bir bölgede açıldı."

## İddia 2: "FVG'ye dönüşte gir" — sıfır

Standart SMC girişi: fiyat boşluğa geri döndüğünde trend yönünde pozisyon aç.

<div class="tablo-kutu">

| Ufuk | İşlem | Ham getiri | Kontrol | Fark | %95 aralık | Net |
|---|---|---|---|---|---|---|
| 2 saat | 101.253 | +7,75 bp | +3,38 | +4,37 | [+0,18, +8,49] | <span class="olumsuz">−5,63</span> |
| 6 saat | 101.253 | +11,22 bp | +0,38 | +10,84 | [+0,69, +20,09] | <span class="olumlu">+0,84</span> |
| 24 saat | 101.240 | +11,71 bp | +6,23 | +5,48 | [−26,72, +34,15] | <span class="olumsuz">−4,52</span> |

</div>

6 saatlik ufukta güven aralığı sıfırı dışlıyor ve net **+0,84 baz puan**. Teknik olarak pozitif.

Pratikte ne demek: 87 dolarlık bir pozisyonda **işlem başına 0,0007 dolar**. Yüz işlem yaparsanız 7 sent kazanırsınız. Gerçek bir etki, ama kullanılabilir değil.

## İddia 3: "Order block'tan tepki gelir" — TERS

Order block, yapıyı kıran sert hareketten önceki son ters renkli mum. İddia: kurumlar pozisyonu orada topladı, fiyat oraya dönerse yine alırlar.

<div class="tablo-kutu">

| Ufuk | İç örnek | %95 aralık | Dış örnek | %95 aralık |
|---|---|---|---|---|
| 2 saat | <span class="olumsuz">−7,75 bp</span> | [−12,43, −2,99] | <span class="olumsuz">−6,50 bp</span> | [−10,56, −2,68] |
| 6 saat | −10,17 bp | [−21,03, +0,25] | −0,47 bp | [−9,85, +9,06] |
| 24 saat | −15,94 bp | — | −5,27 bp | [−36,93, +23,76] |

</div>

<div class="bulgu">
<span class="etiket">Bulgu</span>
Order block'a dönüşte alım yapmak, <strong>her iki veri setinde de anlamlı şekilde negatif</strong>. 2 saatlik ufukta güven aralığı sıfırın yanlış tarafında — komisyondan önce, sadece ham fiyat hareketiyle.
</div>

Sebebi mantıklı. Order block retest'i şu demek: fiyat bir swing tepesini kırdı, sonra geri düştü. Yani **kırılım tutmadı**. SMC bunu "kurumlar pozisyon topluyor" diye okuyor; veri "başarısız kırılım, zayıflık var" diyor.

## Bağımsız doğrulama

Bu sonuçlar tek başımıza bulduğumuz bir şey değil. [IndicatorEdge](https://indicatoredge.io/smart-money-research) aynı soruyu döviz piyasasında sormuş:

> 2.553.973 adet 1 dakikalık EURUSD barı (2019-2025), 54 farklı mekanik SMC kural varyantı. En iyi kazanma oranı %56,3. **Maliyet sonrası kârlı olan: 54'ün 0'ı.** Kâr faktörü aralığı 0,42–0,89.

Ve 34 kaynağı taramışlar: hiçbiri SMC'yi kârlı bir sistem olarak doğrulamıyor. Ama bazı olguların gerçek olduğunu da teslim ediyorlar — stop emirleri belirgin seviyelerde gerçekten kümeleniyor, fiyat onları gerçekten süpürüyor.

Bizim sonucumuz aynı yere düşüyor: **desenler gerçek, üzerine kurulan mekanik kural kâr üretmiyor.**

## Ne işe yarıyor

Üç ölçümden pratikte kullanılabilir iki şey çıkıyor:

**Order block'ta alım yapmayın.** İstatistiksel olarak güç değil zayıflık işareti. Bu, "yapma" biçiminde bir bilgi ve iki veri setinde de doğrulandı.

**FVG kenarları hedef yerleştirmek için kullanılabilir.** Yakındaki bir FVG kenarı, rastgele bir seviyeden yaklaşık %8 daha ulaşılabilir. Yeni işlem açtırmaz ama mevcut bir pozisyonun hedefini koyarken anlamlı.

## Neden bu kadar popüler

SMC'nin gücü doğruluğunda değil, **yanlışlanamaz** olmasında. Her kavramında öznel bir bileşen var. İşlem tuttuysa yapıyı doğru okudunuz, tutmadıysa order block geçersizdi. Kural sabit olmadığı için test de edilemiyor — ve test edilemeyen bir şey asla çürütülemez.

Biz burada tam tersini yapıyoruz: kuralı önceden yazıp, eşiği bir veri setinde seçip, **başka bir veri setinde** doğruluyoruz. Bu testte üç iddiadan biri ayakta kaldı, biri sıfır çıktı, biri ters yönde doğrulandı.

Hangi göstergenin ölçülmesini istediğinizi yazın — sıraya alalım.
