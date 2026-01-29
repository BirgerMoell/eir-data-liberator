/**
 * Austria - ELGA Configuration
 *
 * National health portal: https://www.gesundheit.gv.at
 * ELGA access: https://www.elga.gv.at
 *
 * STATUS: TEMPLATE - Needs community contribution
 * CONTRIBUTOR: [Your name here]
 * LAST UPDATED: [Date]
 */

const ELGAConfig = {
  providerName: 'ELGA',
  country: 'AT',

  urlPatterns: [
    'elga.gv.at',
    'gesundheit.gv.at',
    'meineelga.at'
  ],

  selectors: {
    journalContainer: '.gesundheitsakte, .dokumente, main',
    journalEntry: '.dokument-item, .eintrag, article',
    loadMoreButton: '.mehr-laden, .load-more, button[class*="mehr"]',
    expandButton: '.expand, .aufklappen, .accordion',
    dateElement: '.datum, .date, time',
    titleElement: '.titel, .title, h3',
    categoryElement: '.kategorie, .typ, .badge',
    providerElement: '.einrichtung, .arzt, .provider',
    contentElement: '.inhalt, .content, .details',
    patientName: '.patient-name, .benutzer-name',
    loginIndicators: [
      '.abmelden',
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
      'jän': '01', 'jänner': '01',
      'feb': '02', 'februar': '02',
      'mär': '03', 'märz': '03',
      'apr': '04', 'april': '04',
      'mai': '05',
      'jun': '06', 'juni': '06',
      'jul': '07', 'juli': '07',
      'aug': '08', 'august': '08',
      'sep': '09', 'september': '09',
      'okt': '10', 'oktober': '10',
      'nov': '11', 'november': '11',
      'dez': '12', 'dezember': '12'
    },

    datePatterns: [
      /(\d{4}-\d{2}-\d{2})/,
      /(\d{1,2})\.(\d{1,2})\.(\d{4})/
    ],

    timePatterns: [
      /(\d{1,2}:\d{2})\s*Uhr/i,
      /(\d{1,2}:\d{2})/
    ],

    statusKeywords: {
      'neu': 'New',
      'signiert': 'Signed',
      'nicht signiert': 'Unsigned',
      'abgeschlossen': 'Completed'
    },

    categoryKeywords: [
      'Arztbesuch',
      'Spitalsaufenthalt',
      'Ambulanz',
      'Laborbefund',
      'Rezept',
      'Impfung',
      'Diagnose',
      'Allergie',
      'Medikation',
      'Befund',
      'Entlassungsbrief'
    ],

    providerKeywords: [
      'spital',
      'krankenhaus',
      'ordination',
      'praxis',
      'ambulanz',
      'klinik'
    ],

    tagKeywords: [
      'notfall',
      'kontrolle',
      'rezept',
      'impfung',
      'labor',
      'röntgen'
    ]
  },

  personPatterns: [
    /(?:Dr\.|Arzt|Ärztin)\.?\s*([^(,\n]+)/i,
    /(?:von|durch)\s+([^(,\n]+)/i
  ],

  rolePatterns: [
    /\(([^)]+)\)/
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = ELGAConfig;
} else {
  window.ELGAConfig = ELGAConfig;
}
