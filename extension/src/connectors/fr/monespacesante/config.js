/**
 * France - Mon Espace Santé Configuration
 *
 * National health portal: https://www.monespacesante.fr
 * Also integrates with Ameli: https://www.ameli.fr
 *
 * STATUS: TEMPLATE - Needs community contribution
 * CONTRIBUTOR: [Your name here]
 * LAST UPDATED: [Date]
 */

const MonEspaceSanteConfig = {
  providerName: 'Mon Espace Santé',
  country: 'FR',

  urlPatterns: [
    'monespacesante.fr',
    'ameli.fr/assure',
    'dmp.gouv.fr'
  ],

  selectors: {
    journalContainer: '.documents-sante, .dossier-medical, main',
    journalEntry: '.document-item, .record-item, article',
    loadMoreButton: '.voir-plus, .load-more, button[class*="plus"]',
    expandButton: '.expand, .deplier, .accordion',
    dateElement: '.date, time, [data-date]',
    titleElement: '.titre, .title, h3',
    categoryElement: '.categorie, .type, .badge',
    providerElement: '.professionnel, .etablissement, .provider',
    contentElement: '.contenu, .content, .details',
    patientName: '.nom-patient, .user-name',
    loginIndicators: [
      '.deconnexion',
      '[href*="deconnexion"]',
      '.user-menu',
      '.mon-compte'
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
      'déc': '12', 'décembre': '12'
    },

    datePatterns: [
      /(\d{4}-\d{2}-\d{2})/,
      /(\d{1,2})\/(\d{1,2})\/(\d{4})/,  // DD/MM/YYYY
      /(\d{1,2})\s+(janv|févr|mars|avr|mai|juin|juil|août|sept|oct|nov|déc)[a-zé]*\.?\s*(\d{4})/i
    ],

    timePatterns: [
      /à\s*(\d{1,2}[h:]\d{2})/i,
      /(\d{1,2}:\d{2})/
    ],

    statusKeywords: {
      'nouveau': 'New',
      'signé': 'Signed',
      'non signé': 'Unsigned',
      'terminé': 'Completed',
      'en cours': 'In Progress'
    },

    categoryKeywords: [
      'Consultation',
      'Hospitalisation',
      'Urgences',
      'Analyses',
      'Ordonnance',
      'Vaccination',
      'Diagnostic',
      'Allergie',
      'Traitement',
      'Compte-rendu',
      'Radiologie',
      'Imagerie'
    ],

    providerKeywords: [
      'hôpital',
      'clinique',
      'cabinet',
      'centre de santé',
      'laboratoire',
      'chu',
      'ehpad'
    ],

    tagKeywords: [
      'urgence',
      'consultation',
      'ordonnance',
      'vaccin',
      'prise de sang',
      'radio',
      'scanner',
      'irm'
    ]
  },

  personPatterns: [
    /(?:Dr|Docteur|Médecin|Infirmier)\.?\s*([^(,\n]+)/i,
    /(?:par|rédigé par)\s+([^(,\n]+)/i
  ],

  rolePatterns: [
    /\(([^)]+)\)/,
    /,\s*(Médecin|Infirmier|Spécialiste|Généraliste)/i
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = MonEspaceSanteConfig;
} else {
  window.MonEspaceSanteConfig = MonEspaceSanteConfig;
}
