/**
 * Greece - IDIKA (eHealth) Configuration
 *
 * National health portal: https://www.idika.gr
 * Patient services: https://www.gov.gr (health section)
 *
 * STATUS: TEMPLATE - Needs community contribution
 * CONTRIBUTOR: [Your name here]
 * LAST UPDATED: [Date]
 */

const IDIKAConfig = {
  providerName: 'IDIKA Greece',
  country: 'GR',

  urlPatterns: [
    'idika.gr',
    'gov.gr/ipiresies/ygeia',
    'e-syntagografisi.gr',
    'ehealth.gov.gr'
  ],

  selectors: {
    journalContainer: '.health-records, .iatrika-archeia, main',
    journalEntry: '.record-item, .entry, article',
    loadMoreButton: '.load-more, button[class*="more"]',
    expandButton: '.expand, .toggle, .accordion',
    dateElement: '.date, .imerominia, time',
    titleElement: '.title, .titlos, h3',
    categoryElement: '.category, .katigoria, .badge',
    providerElement: '.provider, .nosokomeio, .iatriko-kentro',
    contentElement: '.content, .periechomeno, .details',
    patientName: '.patient-name, .onoma-astheni',
    loginIndicators: [
      '.logout',
      '.aposyndesi',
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
      'ιαν': '01', 'ιανουάριος': '01', 'ιανουαρίου': '01',
      'φεβ': '02', 'φεβρουάριος': '02', 'φεβρουαρίου': '02',
      'μαρ': '03', 'μάρτιος': '03', 'μαρτίου': '03',
      'απρ': '04', 'απρίλιος': '04', 'απριλίου': '04',
      'μαϊ': '05', 'μάιος': '05', 'μαΐου': '05',
      'ιουν': '06', 'ιούνιος': '06', 'ιουνίου': '06',
      'ιουλ': '07', 'ιούλιος': '07', 'ιουλίου': '07',
      'αυγ': '08', 'αύγουστος': '08', 'αυγούστου': '08',
      'σεπ': '09', 'σεπτέμβριος': '09', 'σεπτεμβρίου': '09',
      'οκτ': '10', 'οκτώβριος': '10', 'οκτωβρίου': '10',
      'νοε': '11', 'νοέμβριος': '11', 'νοεμβρίου': '11',
      'δεκ': '12', 'δεκέμβριος': '12', 'δεκεμβρίου': '12'
    },

    datePatterns: [
      /(\d{4}-\d{2}-\d{2})/,
      /(\d{1,2})\/(\d{1,2})\/(\d{4})/,
      /(\d{1,2})-(\d{1,2})-(\d{4})/
    ],

    timePatterns: [
      /(\d{1,2}:\d{2})/
    ],

    statusKeywords: {
      'νέο': 'New',
      'υπογεγραμμένο': 'Signed',
      'ολοκληρωμένο': 'Completed'
    },

    categoryKeywords: [
      'Επίσκεψη',
      'Νοσηλεία',
      'Επείγοντα',
      'Εργαστήριο',
      'Συνταγή',
      'Εμβολιασμός',
      'Διάγνωση',
      'Αλλεργία',
      'Φαρμακευτική αγωγή'
    ],

    providerKeywords: [
      'νοσοκομείο',
      'κέντρο υγείας',
      'κλινική',
      'ιατρείο'
    ],

    tagKeywords: [
      'επείγον',
      'προγραμματισμένο',
      'συνταγή',
      'εμβόλιο'
    ]
  },

  personPatterns: [
    /(?:Δρ\.|Ιατρός|Νοσηλευτής)\.?\s*([^(,\n]+)/i
  ],

  rolePatterns: [
    /\(([^)]+)\)/
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = IDIKAConfig;
} else {
  window.IDIKAConfig = IDIKAConfig;
}
