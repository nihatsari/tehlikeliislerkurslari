/**
 * Google Ads Script - Paket 1 (10 Yeni Öncelikli Çatı Kurs)
 * Tarih: 03.12.2026
 *
 * Her yeni kurs için ilgili kampanyada AdGroup + RSA Reklam + Anahtar Kelimeler oluşturur.
 * Not: Çift kayıt (duplicate) koruması vardır; mevcut grup/kelime/reklam varsa tekrar eklemez.
 */

function main() {
  var ITEMS = [
    {
      campPrefix: 'kurs.tc - 07 Kimya',
      ag: 'Arıtma Tesisi Operatörlüğü Kursu',
      url: 'https://kurs.tc/kurslar/aritma-tesisi-ve-icme-suyu-aritma-operatorlugu.html',
      keywords: [
        '"arıtma tesisi operatörlüğü kursu"',
        '"atıksu arıtma operatörü belgesi"',
        '"içme suyu arıtma tesisi belgesi"',
        '"su arıtma operatör sertifikası"',
        '[arıtma tesisi operatörlüğü belgesi]'
      ],
      headlines: [
        'Arıtma Tesisi Operatörlüğü',
        'Su & Atıksu Arıtma Belgesi',
        'e-Devlet Onaylı Resmi Belge',
        '2.500 TL Sabit Fiyat KDV Dahil',
        '6331 İSG Zorunlu Eğitim',
        '4 Arkadaşını Getir Kursu Bedava'
      ],
      descriptions: [
        'İçme suyu ve atıksu arıtma tesisleri için 40 saatlik resmi MEB müfredatlı belge.',
        '2.500 TL sabit fiyat, e-Devlet barkodlu sertifika. 4 arkadaşını getirene kurs bedava!'
      ]
    },
    {
      campPrefix: 'kurs.tc - 01 Insaat',
      ag: 'Beton Santral İşleri Kursu',
      url: 'https://kurs.tc/kurslar/beton-santral-operatorlugu-ve-isleri.html',
      keywords: [
        '"beton santral operatörlüğü kursu"',
        '"beton santrali operatör belgesi"',
        '"hazır beton santrali sertifikası"',
        '"santralci belgesi"',
        '[beton santral operatörlüğü belgesi]'
      ],
      headlines: [
        'Beton Santral Operatörlüğü',
        'Hazır Beton Santrali Belgesi',
        'e-Devlet Onaylı Resmi Belge',
        '2.500 TL Sabit Fiyat KDV Dahil',
        '6331 İSG Zorunlu Sertifika',
        '4 Arkadaşını Getir Kursu Bedava'
      ],
      descriptions: [
        'Hazır beton ve şantiye santralleri için 40 saatlik resmi santral operatörü belgesi.',
        '2.500 TL her şey dahil, e-Devlet kayıtlı. Hemen online ön kayıt oluşturun!'
      ]
    },
    {
      campPrefix: 'kurs.tc - 04 Elektrik',
      ag: 'Bobinajcı Elektrik Motor Sarım Kursu',
      url: 'https://kurs.tc/kurslar/bobinajci-elektrik-motor-sarim-egitimi.html',
      keywords: [
        '"bobinajcı kursu"',
        '"bobinajcı belgesi"',
        '"elektrik motor sarım sertifikası"',
        '"bobinaj ustası belgesi"',
        '[bobinajcı belgesi]'
      ],
      headlines: [
        'Bobinajcı Mesleki Belgesi',
        'Elektrik Motor Sarım Kursu',
        'e-Devlet Onaylı Resmi Belge',
        '2.500 TL Sabit Fiyat KDV Dahil',
        '6331 İSG Zorunlu Eğitim',
        '4 Arkadaşını Getir Kursu Bedava'
      ],
      descriptions: [
        'Elektrik motoru, pompa ve trafo bobinaj ustaları için resmi e-Devlet onaylı belge.',
        '2.500 TL sabit fiyat. 4 arkadaşını getirene kendi eğitimi ücretsiz!'
      ]
    },
    {
      campPrefix: 'kurs.tc - 03 Vinc',
      ag: 'Elle Taşıma ve Lojistik Elemanı Kursu',
      url: 'https://kurs.tc/kurslar/elle-tasima-ve-lojistik-depo-elemani.html',
      keywords: [
        '"elle taşıma eğitimi belgesi"',
        '"lojistik elemanı kursu"',
        '"depo elemanı sertifikası"',
        '"yükleme boşaltma belgesi"',
        '[elle taşıma belgesi]'
      ],
      headlines: [
        'Elle Taşıma & Lojistik Belgesi',
        'Depo & Sevkiyat Elemanı Kursu',
        'e-Devlet Onaylı Resmi Belge',
        '2.500 TL Sabit Fiyat KDV Dahil',
        '6331 İSG Zorunlu Eğitim',
        '4 Arkadaşını Getir Kursu Bedava'
      ],
      descriptions: [
        'Depo, antrepo ve kargo ekipleri için Elle Taşıma ve Lojistik resmi İSG belgesi.',
        '2.500 TL sabit fiyat, e-Devlet barkodlu sertifika. Ekip kayıtlarında 4+1 kampanya!'
      ]
    },
    {
      campPrefix: 'kurs.tc - 02 Metal',
      ag: 'Endüstriyel Makine Bakım Onarım Kursu',
      url: 'https://kurs.tc/kurslar/endustriyel-makine-bakim-ve-onarim.html',
      keywords: [
        '"makine bakım ve onarım kursu"',
        '"makine bakım onarım belgesi"',
        '"endüstriyel bakım onarım sertifikası"',
        '"mekanik bakım teknisyeni belgesi"',
        '[makine bakım onarım belgesi]'
      ],
      headlines: [
        'Makine Bakım & Onarım Belgesi',
        'Endüstriyel Bakımcı Sertifikası',
        'e-Devlet Onaylı Resmi Belge',
        '2.500 TL Sabit Fiyat KDV Dahil',
        '6331 İSG Zorunlu Eğitim',
        '4 Arkadaşını Getir Kursu Bedava'
      ],
      descriptions: [
        'Fabrika mekanik bakım ve hidrolik-pnömatik ekipleri için resmi mesleki eğitim belgesi.',
        '2.500 TL her şey dahil, e-Devlet onaylı. Hemen online ön kayıt oluşturun!'
      ]
    },
    {
      campPrefix: 'kurs.tc - 06 Maden',
      ag: 'Mermer İşleme ve Kesim Kursu',
      url: 'https://kurs.tc/kurslar/mermer-isleme-ve-kesim-operatorlugu.html',
      keywords: [
        '"mermer işleme kursu"',
        '"mermer kesim operatör belgesi"',
        '"mermerci sertifikası"',
        '"katrak silim operatörü belgesi"',
        '[mermer işleme belgesi]'
      ],
      headlines: [
        'Mermer İşleme & Kesim Belgesi',
        'Katrak & Silim Operatörü Kursu',
        'e-Devlet Onaylı Resmi Belge',
        '2.500 TL Sabit Fiyat KDV Dahil',
        '6331 İSG Zorunlu Eğitim',
        '4 Arkadaşını Getir Kursu Bedava'
      ],
      descriptions: [
        'Mermer fabrikaları ve doğal taş atölyeleri için resmi mesleki eğitim sertifikası.',
        '2.500 TL sabit fiyat, e-Devlet barkodlu. 4 arkadaşını getirene kursu ücretsiz!'
      ]
    },
    {
      campPrefix: 'kurs.tc - 01 Insaat',
      ag: 'PVC ve Metal Doğrama Kursu',
      url: 'https://kurs.tc/kurslar/pvc-ve-metal-dograma-imalat-montaj.html',
      keywords: [
        '"pvc doğrama kursu"',
        '"pvc doğrama belgesi"',
        '"alüminyum doğrama sertifikası"',
        '"metal doğramacı belgesi"',
        '[pvc doğrama belgesi]'
      ],
      headlines: [
        'PVC & Metal Doğrama Belgesi',
        'Alüminyum Doğrama Sertifikası',
        'e-Devlet Onaylı Resmi Belge',
        '2.500 TL Sabit Fiyat KDV Dahil',
        '6331 İSG Şantiye Zorunlu Belge',
        '4 Arkadaşını Getir Kursu Bedava'
      ],
      descriptions: [
        'PVC pencere, alüminyum cephe ve metal doğrama imalat/montaj ekipleri için resmi belge.',
        '2.500 TL sabit fiyat, e-Devlet onaylı. Şantiye girişleri için hemen kayıt olun!'
      ]
    },
    {
      campPrefix: 'kurs.tc - 01 Insaat',
      ag: 'Yapı Duvarcılığı ve Dekorasyon Kursu',
      url: 'https://kurs.tc/kurslar/yapi-duvarciligi-siva-ve-dekorasyon.html',
      keywords: [
        '"yapı duvarcılığı kursu"',
        '"duvarcı belgesi"',
        '"yapı dekorasyon sertifikası"',
        '"gazbeton duvarcı belgesi"',
        '[duvarcı belgesi]'
      ],
      headlines: [
        'Yapı Duvarcılığı Belgesi',
        'Duvarcı & Dekorasyon Sertifikası',
        'e-Devlet Onaylı Resmi Belge',
        '2.500 TL Sabit Fiyat KDV Dahil',
        '6331 İSG Şantiye Zorunlu Belge',
        '4 Arkadaşını Getir Kursu Bedava'
      ],
      descriptions: [
        'Tuğla, bims, gazbeton duvar örme ve yapı dekorasyon ustaları için resmi İSG belgesi.',
        '2.500 TL sabit fiyat, e-Devlet barkodlu. 4 arkadaşını getirene kursu bedava!'
      ]
    },
    {
      campPrefix: 'kurs.tc - 04 Elektrik',
      ag: 'Asansör ve Elektromekanik Bakım Kursu',
      url: 'https://kurs.tc/kurslar/elektromekanik-tasiyicilar-asansor-bakim.html',
      keywords: [
        '"asansör bakım onarım kursu"',
        '"elektromekanik taşıyıcılar belgesi"',
        '"asansör bakım belgesi"',
        '"asansör teknisyeni sertifikası"',
        '[asansör bakım belgesi]'
      ],
      headlines: [
        'Asansör Bakım Onarım Belgesi',
        'Elektromekanik Taşıyıcılar Kursu',
        'e-Devlet Onaylı Resmi Belge',
        '2.500 TL Sabit Fiyat KDV Dahil',
        '6331 İSG Zorunlu Eğitim',
        '4 Arkadaşını Getir Kursu Bedava'
      ],
      descriptions: [
        'Asansör ve yürüyen merdiven bakım/onarım teknisyenleri için resmi e-Devlet belgesi.',
        '2.500 TL her şey dahil sabit fiyat. Hemen online ön kayıt oluşturun!'
      ]
    },
    {
      campPrefix: 'kurs.tc - 06 Maden',
      ag: 'Sondörlük ve Sondaj İşçiliği Kursu',
      url: 'https://kurs.tc/kurslar/sondorluk-ve-sondaj-isciligi-egitimi.html',
      keywords: [
        '"sondörlük kursu"',
        '"sondörlük belgesi"',
        '"sondaj işçiliği belgesi"',
        '"su sondörlüğü sertifikası"',
        '[sondörlük belgesi]'
      ],
      headlines: [
        'Sondörlük & Sondaj İşçiliği',
        'Su & Jeoteknik Sondaj Belgesi',
        'e-Devlet Onaylı Resmi Belge',
        '2.500 TL Sabit Fiyat KDV Dahil',
        '6331 İSG Zorunlu Eğitim',
        '4 Arkadaşını Getir Kursu Bedava'
      ],
      descriptions: [
        'Su, jeoteknik ve maden sondajı operatör ve kule işçileri için resmi mesleki belge.',
        '2.500 TL sabit fiyat, e-Devlet barkodlu. 4 arkadaşını getirene kursu ücretsiz!'
      ]
    }
  ];

  // Tüm aktif kampanyaları prefix ile eşleştir
  var campMap = {};
  var campIter = AdsApp.campaigns().withCondition("Status != REMOVED").get();
  while (campIter.hasNext()) {
    var c = campIter.next();
    campMap[c.getName()] = c;
  }

  for (var i = 0; i < ITEMS.length; i++) {
    var item = ITEMS[i];
    var campaign = findCampaignByPrefix(campMap, item.campPrefix);
    if (!campaign) {
      Logger.log('UYARI: Kampanya bulunamadı prefix -> ' + item.campPrefix + ' (' + item.ag + ')');
      continue;
    }

    var ag = getOrCreateAdGroup(campaign, item.ag);
    if (!ag) continue;

    var existingKw = {};
    var kwIter = ag.keywords().get();
    while (kwIter.hasNext()) {
      existingKw[kwIter.next().getText().toLowerCase()] = true;
    }

    for (var k = 0; k < item.keywords.length; k++) {
      var kwText = item.keywords[k];
      if (!existingKw[kwText.toLowerCase()]) {
        var res = ag.newKeywordBuilder().withText(kwText).build();
        if (res.isSuccessful()) {
          Logger.log('[' + item.ag + '] Eklendi: ' + kwText);
        } else {
          Logger.log('[' + item.ag + '] HATA: ' + res.getErrors().join(', '));
        }
      }
    }

    if (!ag.ads().withCondition("Status != REMOVED").get().hasNext()) {
      var adBuilder = ag.newAd().responsiveSearchAdBuilder().withFinalUrl(item.url);
      for (var h = 0; h < item.headlines.length; h++) adBuilder.addHeadline(item.headlines[h]);
      for (var d = 0; d < item.descriptions.length; d++) adBuilder.addDescription(item.descriptions[d]);
      var adRes = adBuilder.build();
      if (adRes.isSuccessful()) {
        Logger.log('[' + item.ag + '] RSA oluşturuldu -> ' + item.url);
      } else {
        Logger.log('[' + item.ag + '] RSA HATA: ' + adRes.getErrors().join(', '));
      }
    }
  }

  Logger.log('Paket 1 (10 yeni kurs) Google Ads kurulumu tamamlandı.');
}

function findCampaignByPrefix(campMap, prefix) {
  for (var name in campMap) {
    if (name.indexOf(prefix) === 0) return campMap[name];
  }
  return null;
}

function getOrCreateAdGroup(campaign, name) {
  var iter = campaign.adGroups().withCondition("Name = '" + name + "'").get();
  if (iter.hasNext()) {
    var existing = iter.next();
    if (!existing.isEnabled()) existing.enable();
    return existing;
  }
  var res = campaign.newAdGroupBuilder().withName(name).withCpc(8.0).build();
  if (res.isSuccessful()) {
    Logger.log('Yeni reklam grubu oluşturuldu: ' + name + ' (' + campaign.getName() + ')');
    return res.getResult();
  }
  Logger.log('Reklam grubu oluşturulamadı (' + name + '): ' + res.getErrors().join(', '));
  return null;
}
