/**
 * Norway - Helsenorge Configuration
 *
 * National health portal: https://www.helsenorge.no
 * Patient journal access: https://www.helsenorge.no/pasientjournal
 *
 * STATUS: TEMPLATE - Needs community contribution
 * CONTRIBUTOR: [Your name here]
 * LAST UPDATED: [Date]
 *
 * To contribute:
 * 1. Log into helsenorge.no with BankID
 * 2. Navigate to your patient journal (Pasientjournal)
 * 3. Use browser DevTools to identify the correct CSS selectors
 * 4. Update the selectors below
 * 5. Test the extension and submit a PR
 */

const HelsenorgeConfig = {
  // Provider identification
  providerName: 'Helsenorge',
  country: 'NO',

  // URL patterns that activate this connector
  urlPatterns: [
    'helsenorge.no/pasientjournal',
    'helsenorge.no/journal',
    'helsenorge.no/min-helse',
    'tjenester.helsenorge.no'
  ],

  // DOM selectors - UPDATE THESE based on actual page structure
  selectors: {
    // Main container holding journal entries
    journalContainer: '[data-testid="journal-list"], .journal-container, main',

    // Individual journal entry elements
    journalEntry: '[data-testid="journal-entry"], .journal-item, article',

    // Button to load more entries
    loadMoreButton: '[data-testid="load-more"], .load-more-button, button:contains("Last mer")',

    // Button to expand entry details
    expandButton: '[data-testid="expand"], .expand-button, .accordion-toggle',

    // Date display element
    dateElement: '[data-testid="date"], .entry-date, time',

    // Entry title
    titleElement: '[data-testid="title"], .entry-title, h3',

    // Category/type badge
    categoryElement: '[data-testid="category"], .entry-type, .badge',

    // Healthcare provider name
    providerElement: '[data-testid="provider"], .facility-name, .provider',

    // Entry content/details
    contentElement: '[data-testid="content"], .entry-content, .details',

    // Patient name display
    patientName: '[data-testid="patient-name"], .user-name, .profile-name',

    // Elements that indicate user is logged in
    loginIndicators: [
      '[data-testid="logout"]',
      '.logout-button',
      '[href*="logg-ut"]',
      '.user-menu'
    ]
  },

  // Timing settings
  timing: {
    waitForData: 10000,
    loadMoreDelay: 2000,
    expandDelay: 150,
    maxLoadMoreClicks: 50
  },

  // Norwegian locale settings
  locale: {
    // Norwegian month names
    monthNames: {
      'jan': '01', 'januar': '01',
      'feb': '02', 'februar': '02',
      'mar': '03', 'mars': '03',
      'apr': '04', 'april': '04',
      'mai': '05',
      'jun': '06', 'juni': '06',
      'jul': '07', 'juli': '07',
      'aug': '08', 'august': '08',
      'sep': '09', 'september': '09',
      'okt': '10', 'oktober': '10',
      'nov': '11', 'november': '11',
      'des': '12', 'desember': '12'
    },

    // Date patterns used in Norway
    datePatterns: [
      /(\d{4}-\d{2}-\d{2})/,  // ISO
      /(\d{1,2})\.(\d{1,2})\.(\d{4})/,  // DD.MM.YYYY (common in Norway)
      /(\d{1,2})\.\s*(jan|feb|mar|apr|mai|jun|jul|aug|sep|okt|nov|des)[a-z]*\s*(\d{4})/i
    ],

    // Time patterns
    timePatterns: [
      /kl\.?\s*(\d{1,2}:\d{2})/i,
      /(\d{1,2}:\d{2})/
    ],

    // Status keywords in Norwegian
    statusKeywords: {
      'ny': 'New',
      'nytt': 'New',
      'signert': 'Signed',
      'usignert': 'Unsigned',
      'fullført': 'Completed',
      'avsluttet': 'Completed',
      'ventende': 'Pending'
    },

    // Category keywords in Norwegian
    categoryKeywords: [
      'Legekonsultasjon',
      'Sykehusopphold',
      'Poliklinikk',
      'Epikriser',
      'Prøvesvar',
      'Laboratoriesvar',
      'Røntgen',
      'Resepter',
      'Vaksiner',
      'Diagnoser',
      'Allergier',
      'Legemidler',
      'Henvisninger',
      'Sykemelding'
    ],

    // Provider keywords in Norwegian
    providerKeywords: [
      'sykehus',
      'legesenter',
      'legekontor',
      'fastlege',
      'klinikk',
      'helsestasjon',
      'poliklinikk',
      'akuttmottak',
      'helse',
      'region'
    ],

    // Tag keywords
    tagKeywords: [
      'akutt',
      'planlagt',
      'kontroll',
      'henvisning',
      'resept',
      'vaksine',
      'prøve',
      'blodprøve',
      'røntgen',
      'ultralyd',
      'MR',
      'CT'
    ]
  },

  // Person extraction patterns for Norwegian
  personPatterns: [
    /(?:Lege|Behandler|Sykepleier|Ansvarlig):\s*([^(,\n]+)/i,
    /(?:av|ved)\s+([^(,\n]+)/i
  ],

  // Role extraction
  rolePatterns: [
    /\(([^)]+)\)/,
    /,\s*(Lege|Sykepleier|Overlege|Spesialist|Fastlege)/i
  ]
};

// Export
if (typeof module !== 'undefined' && module.exports) {
  module.exports = HelsenorgeConfig;
} else {
  window.HelsenorgeConfig = HelsenorgeConfig;
}
