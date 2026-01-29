/**
 * Denmark - Sundhed.dk Configuration
 *
 * National health portal: https://www.sundhed.dk
 * Patient journal access: https://www.sundhed.dk/borger/min-side/
 *
 * STATUS: TEMPLATE - Needs community contribution
 * CONTRIBUTOR: [Your name here]
 * LAST UPDATED: [Date]
 *
 * To contribute:
 * 1. Log into sundhed.dk with NemID/MitID
 * 2. Navigate to your health records (Min side)
 * 3. Use browser DevTools to identify the correct CSS selectors
 * 4. Update the selectors below
 * 5. Test the extension and submit a PR
 */

const SundhedConfig = {
  providerName: 'Sundhed.dk',
  country: 'DK',

  urlPatterns: [
    'sundhed.dk/borger',
    'sundhed.dk/min-side',
    'minlog.sundhed.dk',
    'sundhedsjournal.dk'
  ],

  selectors: {
    journalContainer: '.journal-list, .record-container, main, #content',
    journalEntry: '.journal-entry, .record-item, .behandling-item, article',
    loadMoreButton: '.load-more, .vis-flere, button[class*="more"]',
    expandButton: '.expand, .fold-ud, .accordion-toggle',
    dateElement: '.date, .dato, time, [data-date]',
    titleElement: '.title, .titel, h3, h4',
    categoryElement: '.category, .kategori, .type, .badge',
    providerElement: '.provider, .behandlingssted, .hospital',
    contentElement: '.content, .indhold, .details',
    patientName: '.patient-name, .bruger-navn, .user-name',
    loginIndicators: [
      '.log-ud',
      '[href*="logout"]',
      '.user-menu',
      '.min-profil'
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
      'mar': '03', 'marts': '03',
      'apr': '04', 'april': '04',
      'maj': '05',
      'jun': '06', 'juni': '06',
      'jul': '07', 'juli': '07',
      'aug': '08', 'august': '08',
      'sep': '09', 'september': '09',
      'okt': '10', 'oktober': '10',
      'nov': '11', 'november': '11',
      'dec': '12', 'december': '12'
    },

    datePatterns: [
      /(\d{4}-\d{2}-\d{2})/,
      /(\d{1,2})\.(\d{1,2})\.(\d{4})/,
      /(\d{1,2})\.\s*(jan|feb|mar|apr|maj|jun|jul|aug|sep|okt|nov|dec)[a-z]*\s*(\d{4})/i
    ],

    timePatterns: [
      /kl\.?\s*(\d{1,2}:\d{2})/i,
      /(\d{1,2}:\d{2})/
    ],

    statusKeywords: {
      'ny': 'New',
      'nyt': 'New',
      'signeret': 'Signed',
      'usigneret': 'Unsigned',
      'afsluttet': 'Completed',
      'igangværende': 'In Progress'
    },

    categoryKeywords: [
      'Konsultation',
      'Indlæggelse',
      'Ambulant',
      'Epikriser',
      'Prøvesvar',
      'Laboratoriesvar',
      'Billeddiagnostik',
      'Recepter',
      'Vaccinationer',
      'Diagnoser',
      'Allergier',
      'Medicin',
      'Henvisninger',
      'Sygemelding'
    ],

    providerKeywords: [
      'hospital',
      'sygehus',
      'lægeklinik',
      'lægehus',
      'sundhedscenter',
      'region',
      'kommune'
    ],

    tagKeywords: [
      'akut',
      'planlagt',
      'kontrol',
      'henvisning',
      'recept',
      'vaccine',
      'blodprøve',
      'scanning',
      'røntgen'
    ]
  },

  personPatterns: [
    /(?:Læge|Behandler|Sygeplejerske|Ansvarlig):\s*([^(,\n]+)/i,
    /(?:af|ved)\s+([^(,\n]+)/i
  ],

  rolePatterns: [
    /\(([^)]+)\)/,
    /,\s*(Læge|Sygeplejerske|Overlæge|Speciallæge)/i
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = SundhedConfig;
} else {
  window.SundhedConfig = SundhedConfig;
}
