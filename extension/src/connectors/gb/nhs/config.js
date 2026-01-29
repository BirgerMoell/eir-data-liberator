/**
 * United Kingdom - NHS App Configuration
 *
 * National health portal: https://www.nhs.uk
 * Patient access: https://www.nhsapp.service.nhs.uk
 *
 * STATUS: TEMPLATE - Needs community contribution
 * CONTRIBUTOR: [Your name here]
 * LAST UPDATED: [Date]
 */

const NHSConfig = {
  providerName: 'NHS App',
  country: 'GB',

  urlPatterns: [
    'nhsapp.service.nhs.uk',
    'nhs.uk/nhs-app',
    'patient.emisaccess.co.uk',
    'systmonline.tpp-uk.com',
    'patient-access.co.uk'
  ],

  selectors: {
    journalContainer: '.medical-records, .health-records, main',
    journalEntry: '.record-item, .entry, article',
    loadMoreButton: '.load-more, button[class*="more"]',
    expandButton: '.expand, .toggle, .accordion',
    dateElement: '.date, time, [data-date]',
    titleElement: '.title, h3, h4',
    categoryElement: '.category, .type, .badge',
    providerElement: '.provider, .gp-practice, .surgery',
    contentElement: '.content, .details',
    patientName: '.patient-name, .user-name',
    loginIndicators: [
      '.log-out',
      '[href*="logout"]',
      '.user-menu',
      '.nhs-header__user'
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
      'jan': '01', 'january': '01',
      'feb': '02', 'february': '02',
      'mar': '03', 'march': '03',
      'apr': '04', 'april': '04',
      'may': '05',
      'jun': '06', 'june': '06',
      'jul': '07', 'july': '07',
      'aug': '08', 'august': '08',
      'sep': '09', 'september': '09',
      'oct': '10', 'october': '10',
      'nov': '11', 'november': '11',
      'dec': '12', 'december': '12'
    },

    datePatterns: [
      /(\d{4}-\d{2}-\d{2})/,
      /(\d{1,2})\/(\d{1,2})\/(\d{4})/,  // DD/MM/YYYY
      /(\d{1,2})\s+(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\s+(\d{4})/i
    ],

    timePatterns: [
      /(\d{1,2}:\d{2})/,
      /(\d{1,2}:\d{2})\s*(am|pm)/i
    ],

    statusKeywords: {
      'new': 'New',
      'signed': 'Signed',
      'unsigned': 'Unsigned',
      'completed': 'Completed',
      'pending': 'Pending'
    },

    categoryKeywords: [
      'Appointment',
      'Consultation',
      'Hospital admission',
      'Test results',
      'Prescription',
      'Vaccination',
      'Immunisation',
      'Diagnosis',
      'Allergy',
      'Medication',
      'Referral',
      'Discharge summary'
    ],

    providerKeywords: [
      'hospital',
      'surgery',
      'gp practice',
      'clinic',
      'nhs trust',
      'health centre'
    ],

    tagKeywords: [
      'urgent',
      'routine',
      'prescription',
      'vaccine',
      'blood test',
      'x-ray',
      'scan'
    ]
  },

  personPatterns: [
    /(?:Dr|Doctor|Nurse|GP)\.?\s*([^(,\n]+)/i,
    /(?:by|seen by)\s+([^(,\n]+)/i
  ],

  rolePatterns: [
    /\(([^)]+)\)/,
    /,\s*(Doctor|Nurse|GP|Consultant|Specialist)/i
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = NHSConfig;
} else {
  window.NHSConfig = NHSConfig;
}
