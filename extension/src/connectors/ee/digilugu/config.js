/**
 * Estonia - Digilugu (Patient Portal) Configuration
 *
 * National health portal: https://www.digilugu.ee
 *
 * STATUS: TEMPLATE - Needs community contribution
 * CONTRIBUTOR: [Your name here]
 * LAST UPDATED: [Date]
 */

const DigiluguConfig = {
  providerName: 'Digilugu',
  country: 'EE',

  urlPatterns: [
    'digilugu.ee',
    'patsiendiportaal.ee'
  ],

  selectors: {
    journalContainer: '.patient-records, .journal-list, main',
    journalEntry: '.record-item, .entry, article',
    loadMoreButton: '.load-more, button[class*="more"]',
    expandButton: '.expand, .toggle, .accordion',
    dateElement: '.date, time, [data-date]',
    titleElement: '.title, h3, h4',
    categoryElement: '.category, .type, .badge',
    providerElement: '.provider, .facility',
    contentElement: '.content, .details',
    patientName: '.patient-name, .user-name',
    loginIndicators: [
      '.logout',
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
      'jaan': '01', 'jaanuar': '01',
      'veebr': '02', 'veebruar': '02',
      'märts': '03',
      'apr': '04', 'aprill': '04',
      'mai': '05',
      'juuni': '06',
      'juuli': '07',
      'aug': '08', 'august': '08',
      'sept': '09', 'september': '09',
      'okt': '10', 'oktoober': '10',
      'nov': '11', 'november': '11',
      'dets': '12', 'detsember': '12'
    },

    datePatterns: [
      /(\d{4}-\d{2}-\d{2})/,
      /(\d{1,2})\.(\d{1,2})\.(\d{4})/
    ],

    timePatterns: [
      /kell\s*(\d{1,2}:\d{2})/i,
      /(\d{1,2}:\d{2})/
    ],

    statusKeywords: {
      'uus': 'New',
      'allkirjastatud': 'Signed',
      'allkirjastamata': 'Unsigned',
      'lõpetatud': 'Completed'
    },

    categoryKeywords: [
      'Vastuvõtt',
      'Haiglaravi',
      'Ambulatoorne',
      'Laboriuuringud',
      'Retseptid',
      'Vaktsineerimised',
      'Diagnoosid',
      'Ravimid'
    ],

    providerKeywords: [
      'haigla',
      'perearstikeskus',
      'kliinik',
      'tervisekeskus'
    ],

    tagKeywords: [
      'erakorraline',
      'plaaniline',
      'kontroll',
      'saatekiri',
      'retsept',
      'vaktsiin'
    ]
  },

  personPatterns: [
    /(?:Arst|Õde|Vastutav):\s*([^(,\n]+)/i
  ],

  rolePatterns: [
    /\(([^)]+)\)/
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = DigiluguConfig;
} else {
  window.DigiluguConfig = DigiluguConfig;
}
