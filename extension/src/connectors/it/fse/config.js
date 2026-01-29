/**
 * Italy - Fascicolo Sanitario Elettronico (FSE) Configuration
 *
 * National portal: https://www.fascicolosanitario.gov.it
 * Access via SPID or CIE (regional portals may vary)
 *
 * STATUS: TEMPLATE - Needs community contribution
 * CONTRIBUTOR: [Your name here]
 * LAST UPDATED: [Date]
 */

const FSEConfig = {
  providerName: 'Fascicolo Sanitario Elettronico',
  country: 'IT',

  urlPatterns: [
    'fascicolosanitario.gov.it',
    'fascicolo.regione.lombardia.it',
    'fascicolo.regione.veneto.it',
    'fascicolo.regione.lazio.it',
    'toscana.fascicolo',
    'sanita.puglia.it'
  ],

  selectors: {
    journalContainer: '.documenti-sanitari, .fascicolo, main',
    journalEntry: '.documento-item, .record-item, article',
    loadMoreButton: '.carica-altro, .load-more, button[class*="più"]',
    expandButton: '.expand, .espandi, .accordion',
    dateElement: '.data, .date, time',
    titleElement: '.titolo, .title, h3',
    categoryElement: '.categoria, .tipo, .badge',
    providerElement: '.struttura, .medico, .provider',
    contentElement: '.contenuto, .content, .details',
    patientName: '.nome-paziente, .user-name',
    loginIndicators: [
      '.esci',
      '[href*="logout"]',
      '.user-menu',
      '.il-mio-profilo'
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
      'gen': '01', 'gennaio': '01',
      'feb': '02', 'febbraio': '02',
      'mar': '03', 'marzo': '03',
      'apr': '04', 'aprile': '04',
      'mag': '05', 'maggio': '05',
      'giu': '06', 'giugno': '06',
      'lug': '07', 'luglio': '07',
      'ago': '08', 'agosto': '08',
      'set': '09', 'settembre': '09',
      'ott': '10', 'ottobre': '10',
      'nov': '11', 'novembre': '11',
      'dic': '12', 'dicembre': '12'
    },

    datePatterns: [
      /(\d{4}-\d{2}-\d{2})/,
      /(\d{1,2})\/(\d{1,2})\/(\d{4})/,  // DD/MM/YYYY
      /(\d{1,2})\s+(gen|feb|mar|apr|mag|giu|lug|ago|set|ott|nov|dic)[a-z]*\.?\s*(\d{4})/i
    ],

    timePatterns: [
      /ore\s*(\d{1,2}[.:]\d{2})/i,
      /(\d{1,2}:\d{2})/
    ],

    statusKeywords: {
      'nuovo': 'New',
      'firmato': 'Signed',
      'non firmato': 'Unsigned',
      'completato': 'Completed',
      'in corso': 'In Progress'
    },

    categoryKeywords: [
      'Visita',
      'Ricovero',
      'Pronto Soccorso',
      'Esami di laboratorio',
      'Ricetta',
      'Vaccinazione',
      'Diagnosi',
      'Allergia',
      'Terapia',
      'Referto',
      'Radiologia',
      'Lettera di dimissione'
    ],

    providerKeywords: [
      'ospedale',
      'clinica',
      'ambulatorio',
      'asl',
      'azienda sanitaria',
      'policlinico'
    ],

    tagKeywords: [
      'urgenza',
      'visita',
      'ricetta',
      'vaccino',
      'analisi',
      'radiografia',
      'ecografia',
      'tac',
      'risonanza'
    ]
  },

  personPatterns: [
    /(?:Dott\.|Dr\.|Medico|Infermiere)\.?\s*([^(,\n]+)/i,
    /(?:da|redatto da)\s+([^(,\n]+)/i
  ],

  rolePatterns: [
    /\(([^)]+)\)/,
    /,\s*(Medico|Infermiere|Specialista)/i
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = FSEConfig;
} else {
  window.FSEConfig = FSEConfig;
}
