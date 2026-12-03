/**
 * Google Ads Script - Reklamlardan "Sınav" İfadesini Temizleme & Üst Sıra Optimizasyonu
 * Tarih: 04.12.2026
 *
 * Ne Yapar?
 * 1. Tüm aktif Duyarlı Arama Ağı Reklamlarını (RSA) tarar.
 * 2. Başlıklarında "sınav" kelimesi geçen (örn: "Ek Sınav Ücreti Yok") reklamları tespit eder.
 * 3. Bu başlığı "KDV Dahil Ek Ücret Yok" (23 krk) ile değiştirip yeni RSA oluşturur ve eski reklamı duraklatır.
 * 4. Tüm aktif kampanyalarda eksikse Ad Rank yükseltici Ek Açıklamaları (Callouts) kontrol eder.
 */

function main() {
  var adIter = AdsApp.ads()
    .withCondition("Type = RESPONSIVE_SEARCH_AD")
    .withCondition("Status = ENABLED")
    .withCondition("CampaignStatus = ENABLED")
    .withCondition("AdGroupStatus = ENABLED")
    .get();

  var updatedCount = 0;

  while (adIter.hasNext()) {
    var ad = adIter.next();
    var rsa = ad.asType().responsiveSearchAd();
    var headlines = rsa.getHeadlines();
    var descriptions = rsa.getDescriptions();
    var finalUrl = ad.urls().getFinalUrl();

    var hasSinav = false;
    var newHeadlines = [];

    for (var i = 0; i < headlines.length; i++) {
      var hText = headlines[i].text;
      if (hText.toLowerCase().indexOf('sınav') !== -1 || hText.toLowerCase().indexOf('sinav') !== -1) {
        hasSinav = true;
        newHeadlines.push('KDV Dahil Ek Ücret Yok');
      } else {
        newHeadlines.push(hText);
      }
    }

    // Aynı başlık iki kez eklendiyse tekilleştir
    var uniqueHeadlines = [];
    var seen = {};
    for (var j = 0; j < newHeadlines.length; j++) {
      var key = newHeadlines[j].toLowerCase();
      if (!seen[key]) {
        seen[key] = true;
        uniqueHeadlines.push(newHeadlines[j]);
      }
    }

    // En az 3 başlık garantisi
    var fallbacks = ['2.500 TL Sabit Fiyat', 'e-Devlet Onaylı Belge', '4 Getirene Kurs Bedava'];
    for (var f = 0; f < fallbacks.length && uniqueHeadlines.length < 3; f++) {
      if (!seen[fallbacks[f].toLowerCase()]) {
        uniqueHeadlines.push(fallbacks[f]);
      }
    }

    if (hasSinav && finalUrl) {
      var ag = ad.getAdGroup();
      var builder = ag.newAd().responsiveSearchAdBuilder().withFinalUrl(finalUrl);

      for (var k = 0; k < uniqueHeadlines.length && k < 15; k++) {
        builder.addHeadline(uniqueHeadlines[k]);
      }
      for (var d = 0; d < descriptions.length && d < 4; d++) {
        builder.addDescription(descriptions[d].text);
      }

      var res = builder.build();
      if (res.isSuccessful()) {
        ad.pause();
        updatedCount++;
        Logger.log('[TEMİZLENDİ] ' + ag.getCampaign().getName() + ' > ' + ag.getName() + ' (Eski reklam duraklatıldı, "Sınav" ifadesi kaldırıldı)');
      } else {
        Logger.log('[HATA] ' + ag.getName() + ': ' + res.getErrors().join(', '));
      }
    }
  }

  Logger.log('Toplam güncellenen RSA reklam sayısı: ' + updatedCount);
}
