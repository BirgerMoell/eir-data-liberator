/**
 * Germany - ePA (elektronische Patientenakte) Configuration
 *
 * Electronic patient record access varies by insurance provider.
 * Common portals include apps from TK, AOK, Barmer, DAK, etc.
 *
 * STATUS: TEMPLATE - Needs community contribution
 * CONTRIBUTOR: [Your name here]
 * LAST UPDATED: [Date]
 *
 * Note: Germany's ePA is accessed through individual health insurance apps.
 * This config provides common patterns - may need insurance-specific variants.
 */

const EPAConfig = {
  providerName: 'ePA Germany',
  country: 'DE',

  // Common ePA portal patterns - add specific insurance URLs
  urlPatterns: [
    'meine-gesundheit.de',
    'epa.aok.de',
    'tk-safe.de',
    'barmer.de/epa',
    'dak.de/epa',
    'vivy.com',
    'gesundheit.de/epa'
  ],

  selectors: {
    journalContainer: '.patient-akte, .health-records, main',
    journalEntry: '.record-item, .document-item, article',
    loadMoreButton: '.mehr-laden, .load-more, button[class*="more"]',
    expandButton: '.expand, .aufklappen, .accordion',
    dateElement: '.datum, .date, time',
    titleElement: '.titel, .title, h3',
    categoryElement: '.kategorie, .category, .badge',
    providerElement: '.arztpraxis, .krankenhaus, .provider',
    contentElement: '.inhalt, .content, .details',
    patientName: '.patient-name, .versicherter-name, .user-name',
    loginIndicators: [
      '.abmelden',
      '[href*="logout"]',
      '.user-menu',
      '.mein-konto'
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
      'jan': '01', 'januar': '01',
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
      /(\d{1,2})\.(\d{1,2})\.(\d{4})/  // DD.MM.YYYY common in Germany
    ],

    timePatterns: [
      /(\d{1,2}:\d{2})\s*Uhr/i,
      /(\d{1,2}:\d{2})/
    ],

    statusKeywords: {
      'neu': 'New',
      'unterschrieben': 'Signed',
      'nicht unterschrieben': 'Unsigned',
      'abgeschlossen': 'Completed',
      'offen': 'Pending'
    },

    categoryKeywords: [
      'Arztbesuch',
      'Krankenhausaufenthalt',
      'Ambulant',
      'Laborbefund',
      'Rezept',
      'Impfung',
      'Diagnose',
      'Allergie',
      'Medikation',
      'Überweisung',
      'Arztbrief',
      'Befund',
      'Röntgen',
      'MRT',
      'CT'
    ],

    providerKeywords: [
      'krankenhaus',
      'klinik',
      'praxis',
      'arztpraxis',
      'mvz',
      'gesundheitszentrum',
      'klinikum',
      'universitätsklinikum'
    ],

    tagKeywords: [
      'notfall',
      'vorsorge',
      'kontrolluntersuchung',
      'überweisung',
      'rezept',
      'impfung',
      'blutuntersuchung',
      'röntgen'
    ]
  },

  personPatterns: [
    /(?:Arzt|Ärztin|Behandelnder|Dr\.):\s*([^(,\n]+)/i,
    /(?:von|durch)\s+(?:Dr\.\s*)?([^(,\n]+)/i
  ],

  rolePatterns: [
    /\(([^)]+)\)/,
    /,\s*(Arzt|Ärztin|Facharzt|Hausarzt|Krankenschwester)/i
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = EPAConfig;
} else {
  window.EPAConfig = EPAConfig;
}
