/**
 * Google Ads Script - Kalorifer Ateşçisi (Doğalgaz 48 Saat & Katı/Sıvı 76 Saat) Yönlendirme & Ayrıştırma
 * Tarih: 02.12.2026
 *
 * Ne Yapar?
 * 1. "kurs.tc - 05 Tesisat Kazan ve Sogutma" kampanyasında 2 yeni Reklam Grubu oluşturur (varsa günceller):
 *    - "Doğalgaz Yakıtlı Kalorifer Ateşçisi Kursu" -> https://kurs.tc/kurslar/dogalgaz-yakitli-kalorifer-atescisi-kursu.html
 *    - "Katı ve Sıvı Yakıtlı Kalorifer Ateşçisi Kursu" -> https://kurs.tc/kurslar/kati-ve-sivi-yakitli-kalorifer-atescisi-kursu.html
 * 2. Her reklam grubuna halk ağzı ve resmi anahtar kelimeleri + Duyarlı Arama Ağı Reklamı (RSA) ekler.
 * 3. Eski "Buhar Kazanı Operatörlüğü Kursu" grubundaki genel ateşçi / kazan yakıcı kelimelerini DURAKLATIR (çakışmayı önler).
 */

function main() {
  var CAMPAIGN_NAME = 'kurs.tc - 05 Tesisat Kazan ve Sogutma';
  var OLD_AD_GROUP_NAME = 'Buhar Kazanı Operatörlüğü Kursu';

  var campaignIter = AdsApp.campaigns()
    .withCondition("Name = '" + CAMPAIGN_NAME + "'")
    .get();

  if (!campaignIter.hasNext()) {
    Logger.log('HATA: Kampanya bulunamadı -> ' + CAMPAIGN_NAME);
    return;
  }

  var campaign = campaignIter.next();
  Logger.log('Kampanya bulundu: ' + campaign.getName());

  // 1. Yeni Reklam Grupları ve Hedef URL'ler
  var newGroups = [
    {
      name: 'Doğalgaz Yakıtlı Kalorifer Ateşçisi Kursu',
      url: 'https://kurs.tc/kurslar/dogalgaz-yakitli-kalorifer-atescisi-kursu.html',
      keywords: [
        '"doğalgaz kalorifer ateşçisi belgesi"',
        '"doğalgaz yakıtlı kalorifer ateşçisi kursu"',
        '"doğalgaz kazan yakıcı belgesi"',
        '"doğalgaz kazan yakma belgesi"',
        '"kalorifer ateşçisi belgesi"',
        '"kalorifer yakma belgesi"',
        '[kalorifer ateşçisi belgesi]',
        '[doğalgaz kalorifer ateşçisi belgesi]',
        '[doğalgaz kazan yakıcı belgesi]',
        '"merkezi sistem kazan dairesi belgesi"'
      ],
      headlines: [
        'Doğalgaz Kalorifer Ateşçisi',
        'Doğalgaz Kazan Yakıcı Belgesi',
        '48 Saatlik MEB Müfredatlı Kurs',
        'e-Devlet Onaylı Ateşçi Belgesi',
        '2.500 TL Sabit Fiyat KDV Dahil',
        '6331 İSG Zorunlu Yetki Belgesi',
        '4 Arkadaşını Getir Kursu Bedava',
        'Üniversite Onaylı Resmi Belge',
        'Online Eğitim & Hızlı Belge',
        'Kazan Dairesi Görevlisi Kursu'
      ],
      descriptions: [
        '48 saatlik Doğalgaz Yakıtlı Kalorifer Ateşçisi Kursu. e-Devlet barkodlu, 2.500 TL sabit fiyat.',
        'Site, okul, hastane ve sanayi kazan daireleri için resmi doğalgaz kazan yakıcı belgesi.',
        '6331 İSG denetimlerine tam uyumlu sertifika. 4 arkadaşını getirene kendi kursu ücretsiz!',
        'Hemen online ön kayıt oluşturun, belgenizi e-Devlet kapısı üzerinden ömür boyu doğrulayın.'
      ]
    },
    {
      name: 'Katı ve Sıvı Yakıtlı Kalorifer Ateşçisi Kursu',
      url: 'https://kurs.tc/kurslar/kati-ve-sivi-yakitli-kalorifer-atescisi-kursu.html',
      keywords: [
        '"katı ve sıvı yakıtlı kalorifer ateşçisi kursu"',
        '"katı yakıtlı kalorifer ateşçisi belgesi"',
        '"kömürlü kazan yakıcı belgesi"',
        '"fuel oil kazan yakıcı belgesi"',
        '"kazan yakıcı belgesi"',
        '"kazan yakma belgesi"',
        '"kazancı belgesi"',
        '[katı yakıtlı kalorifer ateşçisi belgesi]',
        '[kazan yakıcı belgesi]',
        '[kazan yakma belgesi]'
      ],
      headlines: [
        'Katı Sıvı Kalorifer Ateşçisi',
        'Kömürlü Kazan Yakıcı Belgesi',
        '76 Saatlik MEB Müfredatlı Kurs',
        'e-Devlet Onaylı Ateşçi Belgesi',
        '2.500 TL Sabit Fiyat KDV Dahil',
        'Fuel-Oil & Katı Yakıt Kazanı',
        '4 Arkadaşını Getir Kursu Bedava',
        '6331 İSG Zorunlu Yetki Belgesi',
        'Üniversite Onaylı Resmi Belge',
        'Online Eğitim & Hızlı Belge'
      ],
      descriptions: [
        '76 saatlik Katı ve Sıvı Yakıtlı Kalorifer Ateşçisi Kursu. e-Devlet barkodlu resmi belge.',
        'Kömürlü, peletli ve fuel-oil kazan daireleri için geçerli resmi kazan yakıcı sertifikası.',
        'Her şey dahil 2.500 TL sabit fiyat. 4 arkadaşını getirene kendi eğitimi ücretsiz!',
        'Apartman, okul, otel ve fabrika kazan daireleri için hemen online ön kayıt oluşturun.'
      ]
    }
  ];

  for (var i = 0; i < newGroups.length; i++) {
    var cfg = newGroups[i];
    var ag = getOrCreateAdGroup(campaign, cfg.name);
    if (!ag) continue;

    // Anahtar kelimeleri ekle
    var existingKw = {};
    var kwIter = ag.keywords().get();
    while (kwIter.hasNext()) {
      existingKw[kwIter.next().getText().toLowerCase()] = true;
    }

    for (var k = 0; k < cfg.keywords.length; k++) {
      var kwText = cfg.keywords[k];
      if (!existingKw[kwText.toLowerCase()]) {
        var res = ag.newKeywordBuilder().withText(kwText).build();
        if (res.isSuccessful()) {
          Logger.log('[' + cfg.name + '] Eklendi: ' + kwText);
        } else {
          Logger.log('[' + cfg.name + '] HATA (' + kwText + '): ' + res.getErrors().join(', '));
        }
      }
    }

    // Reklam yoksa RSA oluştur
    if (!ag.ads().withCondition("Status != REMOVED").get().hasNext()) {
      var adBuilder = ag.newAd().responsiveSearchAdBuilder().withFinalUrl(cfg.url);
      for (var h = 0; h < cfg.headlines.length; h++) {
        adBuilder.addHeadline(cfg.headlines[h]);
      }
      for (var d = 0; d < cfg.descriptions.length; d++) {
        adBuilder.addDescription(cfg.descriptions[d]);
      }
      var adRes = adBuilder.build();
      if (adRes.isSuccessful()) {
        Logger.log('[' + cfg.name + '] RSA reklamı oluşturuldu -> ' + cfg.url);
      } else {
        Logger.log('[' + cfg.name + '] RSA HATA: ' + adRes.getErrors().join(', '));
      }
    } else {
      Logger.log('[' + cfg.name + '] Aktif reklam zaten mevcut.');
    }
  }

  // 2. Eski "Buhar Kazanı Operatörlüğü Kursu" grubundaki genel ateşçi / yakıcı kelimelerini duraklat
  var oldAgIter = campaign.adGroups()
    .withCondition("Name = '" + OLD_AD_GROUP_NAME + "'")
    .get();

  if (oldAgIter.hasNext()) {
    var oldAg = oldAgIter.next();
    var moveFragments = [
      'kalorifer ateşçisi',
      'kazan yakıcı',
      'kazan yakma',
      'kalorifer yakma',
      'kazancı belgesi'
    ];
    var oldKwIter = oldAg.keywords().withCondition("Status = ENABLED").get();
    while (oldKwIter.hasNext()) {
      var kw = oldKwIter.next();
      var txt = kw.getText().toLowerCase();
      for (var m = 0; m < moveFragments.length; m++) {
        if (txt.indexOf(moveFragments[m]) !== -1) {
          kw.pause();
          Logger.log('[Çakışma Önleme] Eski gruptan duraklatıldı: ' + kw.getText());
          break;
        }
      }
    }
  }

  Logger.log('Kalorifer Ateşçisi yönlendirme scripti tamamlandı.');
}

function getOrCreateAdGroup(campaign, name) {
  var iter = campaign.adGroups().withCondition("Name = '" + name + "'").get();
  if (iter.hasNext()) {
    var existing = iter.next();
    if (!existing.isEnabled()) existing.enable();
    Logger.log('Mevcut reklam grubu kullanılıyor: ' + name);
    return existing;
  }
  var res = campaign.newAdGroupBuilder().withName(name).withCpc(8.0).build();
  if (res.isSuccessful()) {
    Logger.log('Yeni reklam grubu oluşturuldu: ' + name);
    return res.getResult();
  }
  Logger.log('Reklam grubu oluşturulamadı (' + name + '): ' + res.getErrors().join(', '));
  return null;
}
