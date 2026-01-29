/**
 * Netherlands - MijnGezondheid.net Configuration
 *
 * Patient portal: https://www.mijngezondheid.net
 * Login via DigiD
 *
 * STATUS: TEMPLATE - Needs community contribution
 * CONTRIBUTOR: [Your name here]
 * LAST UPDATED: [Date]
 */

const MijnGezondheidConfig = {
  providerName: 'MijnGezondheid.net',
  country: 'NL',

  urlPatterns: [
    'mijngezondheid.net',
    'mijnpgo.nl',
    'patientportaal.nl'
  ],

  selectors: {
    journalContainer: '.medische-gegevens, .dossier, main',
    journalEntry: '.record-item, .dossier-item, article',
    loadMoreButton: '.meer-laden, .load-more, button[class*="meer"]',
    expandButton: '.expand, .uitklappen, .accordion',
    dateElement: '.datum, .date, time',
    titleElement: '.titel, .title, h3',
    categoryElement: '.categorie, .type, .badge',
    providerElement: '.huisarts, .zorgverlener, .provider',
    contentElement: '.inhoud, .content, .details',
    patientName: '.patient-naam, .user-name',
    loginIndicators: [
      '.uitloggen',
      '[href*="logout"]',
      '.user-menu',
      '.mijn-account'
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
      'jan': '01', 'januari': '01',
      'feb': '02', 'februari': '02',
      'mrt': '03', 'maart': '03',
      'apr': '04', 'april': '04',
      'mei': '05',
      'jun': '06', 'juni': '06',
      'jul': '07', 'juli': '07',
      'aug': '08', 'augustus': '08',
      'sep': '09', 'september': '09',
      'okt': '10', 'oktober': '10',
      'nov': '11', 'november': '11',
      'dec': '12', 'december': '12'
    },

    datePatterns: [
      /(\d{4}-\d{2}-\d{2})/,
      /(\d{1,2})-(\d{1,2})-(\d{4})/,  // DD-MM-YYYY
      /(\d{1,2})\s+(jan|feb|mrt|apr|mei|jun|jul|aug|sep|okt|nov|dec)[a-z]*\.?\s*(\d{4})/i
    ],

    timePatterns: [
      /om\s*(\d{1,2}:\d{2})/i,
      /(\d{1,2}:\d{2})/
    ],

    statusKeywords: {
      'nieuw': 'New',
      'ondertekend': 'Signed',
      'niet ondertekend': 'Unsigned',
      'afgerond': 'Completed',
      'lopend': 'In Progress'
    },

    categoryKeywords: [
      'Consult',
      'Ziekenhuisopname',
      'Polikliniek',
      'Laboratorium',
      'Recept',
      'Vaccinatie',
      'Diagnose',
      'Allergie',
      'Medicatie',
      'Verwijzing',
      'Brief'
    ],

    providerKeywords: [
      'ziekenhuis',
      'huisartsenpraktijk',
      'kliniek',
      'apotheek',
      'laboratorium',
      'ggz'
    ],

    tagKeywords: [
      'spoed',
      'consult',
      'recept',
      'vaccinatie',
      'bloedonderzoek',
      'röntgen',
      'echo'
    ]
  },

  personPatterns: [
    /(?:Arts|Huisarts|Specialist|Verpleegkundige):\s*([^(,\n]+)/i,
    /(?:door|van)\s+([^(,\n]+)/i
  ],

  rolePatterns: [
    /\(([^)]+)\)/,
    /,\s*(Arts|Huisarts|Specialist|Verpleegkundige)/i
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = MijnGezondheidConfig;
} else {
  window.MijnGezondheidConfig = MijnGezondheidConfig;
}
