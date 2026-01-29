/**
 * Ireland - HSE Patient Portal Configuration
 *
 * National health portal: https://www.hse.ie
 * Patient portal: Various regional implementations
 *
 * STATUS: TEMPLATE - Needs community contribution
 * CONTRIBUTOR: [Your name here]
 * LAST UPDATED: [Date]
 */

const HSEConfig = {
  providerName: 'HSE Ireland',
  country: 'IE',

  urlPatterns: [
    'hse.ie/patient',
    'patient.hse.ie',
    'healthmail.ie'
  ],

  selectors: {
    journalContainer: '.health-records, .patient-records, main',
    journalEntry: '.record-item, .entry, article',
    loadMoreButton: '.load-more, button[class*="more"]',
    expandButton: '.expand, .toggle, .accordion',
    dateElement: '.date, time, [data-date]',
    titleElement: '.title, h3, h4',
    categoryElement: '.category, .type, .badge',
    providerElement: '.provider, .hospital, .gp',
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
      'jan': '01', 'january': '01', 'eanáir': '01',
      'feb': '02', 'february': '02', 'feabhra': '02',
      'mar': '03', 'march': '03', 'márta': '03',
      'apr': '04', 'april': '04', 'aibreán': '04',
      'may': '05', 'bealtaine': '05',
      'jun': '06', 'june': '06', 'meitheamh': '06',
      'jul': '07', 'july': '07', 'iúil': '07',
      'aug': '08', 'august': '08', 'lúnasa': '08',
      'sep': '09', 'september': '09', 'meán fómhair': '09',
      'oct': '10', 'october': '10', 'deireadh fómhair': '10',
      'nov': '11', 'november': '11', 'samhain': '11',
      'dec': '12', 'december': '12', 'nollaig': '12'
    },

    datePatterns: [
      /(\d{4}-\d{2}-\d{2})/,
      /(\d{1,2})\/(\d{1,2})\/(\d{4})/
    ],

    timePatterns: [
      /(\d{1,2}:\d{2})/,
      /(\d{1,2}:\d{2})\s*(am|pm)/i
    ],

    statusKeywords: {
      'new': 'New',
      'signed': 'Signed',
      'completed': 'Completed'
    },

    categoryKeywords: [
      'Appointment',
      'Consultation',
      'Hospital',
      'Test results',
      'Prescription',
      'Vaccination',
      'Diagnosis',
      'Referral'
    ],

    providerKeywords: [
      'hospital',
      'gp surgery',
      'health centre',
      'clinic'
    ],

    tagKeywords: [
      'urgent',
      'routine',
      'prescription',
      'vaccine',
      'blood test'
    ]
  },

  personPatterns: [
    /(?:Dr|Doctor|Nurse)\.?\s*([^(,\n]+)/i
  ],

  rolePatterns: [
    /\(([^)]+)\)/
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = HSEConfig;
} else {
  window.HSEConfig = HSEConfig;
}
