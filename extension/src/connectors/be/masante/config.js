/**
 * Belgium - MaSanté / MijnGezondheid Configuration
 *
 * National health portal: https://www.masante.belgique.be (FR)
 * Also: https://www.mijngezondheid.belgie.be (NL)
 *
 * STATUS: TEMPLATE - Needs community contribution
 * CONTRIBUTOR: [Your name here]
 * LAST UPDATED: [Date]
 */

const MaSanteConfig = {
  providerName: 'MaSanté Belgium',
  country: 'BE',

  urlPatterns: [
    'masante.belgique.be',
    'mijngezondheid.belgie.be',
    'ehealth.fgov.be'
  ],

  selectors: {
    journalContainer: '.dossier-medical, .health-records, main',
    journalEntry: '.document-item, .record-item, article',
    loadMoreButton: '.voir-plus, .meer-laden, button[class*="plus"]',
    expandButton: '.expand, .deplier, .accordion',
    dateElement: '.date, time, [data-date]',
    titleElement: '.titre, .title, h3',
    categoryElement: '.categorie, .type, .badge',
    providerElement: '.prestataire, .zorgverlener, .provider',
    contentElement: '.contenu, .content, .details',
    patientName: '.nom-patient, .patient-naam',
    loginIndicators: [
      '.deconnexion',
      '.uitloggen',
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
    // Combined French and Dutch month names
    monthNames: {
      // French
      'janv': '01', 'janvier': '01',
      'févr': '02', 'février': '02',
      'mars': '03',
      'avr': '04', 'avril': '04',
      'mai': '05',
      'juin': '06',
      'juil': '07', 'juillet': '07',
      'août': '08',
      'sept': '09', 'septembre': '09',
      'oct': '10', 'octobre': '10',
      'nov': '11', 'novembre': '11',
      'déc': '12', 'décembre': '12',
      // Dutch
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
      'dec': '12', 'december': '12'
    },

    datePatterns: [
      /(\d{4}-\d{2}-\d{2})/,
      /(\d{1,2})\/(\d{1,2})\/(\d{4})/,
      /(\d{1,2})-(\d{1,2})-(\d{4})/
    ],

    timePatterns: [
      /à\s*(\d{1,2}[h:]\d{2})/i,
      /om\s*(\d{1,2}:\d{2})/i,
      /(\d{1,2}:\d{2})/
    ],

    statusKeywords: {
      'nouveau': 'New', 'nieuw': 'New',
      'signé': 'Signed', 'ondertekend': 'Signed',
      'non signé': 'Unsigned', 'niet ondertekend': 'Unsigned',
      'terminé': 'Completed', 'afgerond': 'Completed'
    },

    categoryKeywords: [
      // French
      'Consultation', 'Hospitalisation', 'Analyses', 'Ordonnance', 'Vaccination',
      // Dutch
      'Consult', 'Ziekenhuisopname', 'Laboratorium', 'Voorschrift', 'Vaccinatie'
    ],

    providerKeywords: [
      'hôpital', 'clinique', 'cabinet',
      'ziekenhuis', 'kliniek', 'praktijk'
    ],

    tagKeywords: [
      'urgence', 'consultation', 'ordonnance', 'vaccin',
      'spoed', 'consult', 'voorschrift', 'vaccin'
    ]
  },

  personPatterns: [
    /(?:Dr|Docteur|Médecin|Arts|Dokter)\.?\s*([^(,\n]+)/i
  ],

  rolePatterns: [
    /\(([^)]+)\)/
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = MaSanteConfig;
} else {
  window.MaSanteConfig = MaSanteConfig;
}
