/**
 * Czech Republic - eZdraví Configuration
 *
 * National health portal: https://www.uzis.cz
 * Patient portal: Various regional implementations
 *
 * STATUS: TEMPLATE - Needs community contribution
 * CONTRIBUTOR: [Your name here]
 * LAST UPDATED: [Date]
 */

const EZdraviConfig = {
  providerName: 'eZdraví',
  country: 'CZ',

  urlPatterns: [
    'erecept.sukl.cz',
    'ocko.uzis.cz',
    'ezdravi.cz'
  ],

  selectors: {
    journalContainer: '.zdravotni-zaznamy, .records, main',
    journalEntry: '.zaznam-item, .entry, article',
    loadMoreButton: '.nacist-dalsi, .load-more',
    expandButton: '.expand, .rozbalit, .accordion',
    dateElement: '.datum, .date, time',
    titleElement: '.nazev, .title, h3',
    categoryElement: '.kategorie, .typ, .badge',
    providerElement: '.poskytovatel, .nemocnice, .provider',
    contentElement: '.obsah, .content, .details',
    patientName: '.jmeno-pacienta, .user-name',
    loginIndicators: [
      '.odhlasit',
      '[href*="logout"]',
      '.user-menu'
    ]
  },

  timing: {
    waitForData: 10000,
    loadMoreDelay: 2000,
    expandDelay: 150,
    maxLoadMoreClicks: 50
  },

  locale: {
    monthNames: {
      'led': '01', 'leden': '01', 'ledna': '01',
      'úno': '02', 'únor': '02', 'února': '02',
      'bře': '03', 'březen': '03', 'března': '03',
      'dub': '04', 'duben': '04', 'dubna': '04',
      'kvě': '05', 'květen': '05', 'května': '05',
      'čer': '06', 'červen': '06', 'června': '06',
      'čvc': '07', 'červenec': '07', 'července': '07',
      'srp': '08', 'srpen': '08', 'srpna': '08',
      'zář': '09', 'září': '09',
      'říj': '10', 'říjen': '10', 'října': '10',
      'lis': '11', 'listopad': '11', 'listopadu': '11',
      'pro': '12', 'prosinec': '12', 'prosince': '12'
    },

    datePatterns: [
      /(\d{4}-\d{2}-\d{2})/,
      /(\d{1,2})\.(\d{1,2})\.(\d{4})/
    ],

    timePatterns: [
      /(\d{1,2}:\d{2})/
    ],

    statusKeywords: {
      'nový': 'New', 'nové': 'New',
      'podepsaný': 'Signed', 'podepsané': 'Signed',
      'dokončený': 'Completed', 'dokončené': 'Completed'
    },

    categoryKeywords: [
      'Vyšetření',
      'Hospitalizace',
      'Pohotovost',
      'Laboratoř',
      'Recept',
      'Očkování',
      'Diagnóza',
      'Alergie',
      'Léky'
    ],

    providerKeywords: [
      'nemocnice',
      'ordinace',
      'klinika',
      'poliklinika',
      'zdravotnické zařízení'
    ],

    tagKeywords: [
      'akutní',
      'kontrola',
      'recept',
      'očkování',
      'krevní test'
    ]
  },

  personPatterns: [
    /(?:MUDr\.|Doktor|Lékař|Sestra)\.?\s*([^(,\n]+)/i
  ],

  rolePatterns: [
    /\(([^)]+)\)/
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = EZdraviConfig;
} else {
  window.EZdraviConfig = EZdraviConfig;
}
