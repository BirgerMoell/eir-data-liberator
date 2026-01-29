/**
 * Finland - Kanta (My Kanta Pages) Configuration
 *
 * National health portal: https://www.kanta.fi
 * Patient portal: https://www.kanta.fi/omakanta
 *
 * STATUS: TEMPLATE - Needs community contribution
 * CONTRIBUTOR: [Your name here]
 * LAST UPDATED: [Date]
 */

const KantaConfig = {
  providerName: 'Kanta',
  country: 'FI',

  urlPatterns: [
    'kanta.fi/omakanta',
    'kanta.fi/omat-tiedot',
    'omakanta.fi'
  ],

  selectors: {
    journalContainer: '.patient-records, .record-list, main',
    journalEntry: '.record-item, .entry, article',
    loadMoreButton: '.load-more, .näytä-lisää, button[class*="more"]',
    expandButton: '.expand, .avaa, .accordion',
    dateElement: '.date, .päivämäärä, time',
    titleElement: '.title, .otsikko, h3',
    categoryElement: '.category, .tyyppi, .badge',
    providerElement: '.provider, .palveluntuottaja, .facility',
    contentElement: '.content, .sisältö, .details',
    patientName: '.patient-name, .käyttäjä, .user-name',
    loginIndicators: [
      '.kirjaudu-ulos',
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
      'tammi': '01', 'tammikuu': '01',
      'helmi': '02', 'helmikuu': '02',
      'maalis': '03', 'maaliskuu': '03',
      'huhti': '04', 'huhtikuu': '04',
      'touko': '05', 'toukokuu': '05',
      'kesä': '06', 'kesäkuu': '06',
      'heinä': '07', 'heinäkuu': '07',
      'elo': '08', 'elokuu': '08',
      'syys': '09', 'syyskuu': '09',
      'loka': '10', 'lokakuu': '10',
      'marras': '11', 'marraskuu': '11',
      'joulu': '12', 'joulukuu': '12'
    },

    datePatterns: [
      /(\d{4}-\d{2}-\d{2})/,
      /(\d{1,2})\.(\d{1,2})\.(\d{4})/
    ],

    timePatterns: [
      /klo\.?\s*(\d{1,2}:\d{2})/i,
      /(\d{1,2}:\d{2})/
    ],

    statusKeywords: {
      'uusi': 'New',
      'allekirjoitettu': 'Signed',
      'allekirjoittamaton': 'Unsigned',
      'valmis': 'Completed'
    },

    categoryKeywords: [
      'Vastaanotto',
      'Sairaalahoito',
      'Poliklinikka',
      'Laboratoriokokeet',
      'Reseptit',
      'Rokotukset',
      'Diagnoosit',
      'Allergiat',
      'Lääkitys'
    ],

    providerKeywords: [
      'sairaala',
      'terveyskeskus',
      'lääkäriasema',
      'klinikka',
      'hyvinvointialue'
    ],

    tagKeywords: [
      'päivystys',
      'ajanvaraus',
      'kontrolli',
      'lähete',
      'resepti',
      'rokote',
      'verikoe'
    ]
  },

  personPatterns: [
    /(?:Lääkäri|Hoitaja|Vastuuhenkilö):\s*([^(,\n]+)/i,
    /(?:kirjannut|tehnyt)\s+([^(,\n]+)/i
  ],

  rolePatterns: [
    /\(([^)]+)\)/,
    /,\s*(Lääkäri|Sairaanhoitaja|Erikoislääkäri)/i
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = KantaConfig;
} else {
  window.KantaConfig = KantaConfig;
}
