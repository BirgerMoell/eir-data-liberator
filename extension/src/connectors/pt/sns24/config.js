/**
 * Portugal - SNS 24 Configuration
 *
 * National health portal: https://www.sns24.gov.pt
 * Patient area: https://servicos.min-saude.pt/utente/
 *
 * STATUS: TEMPLATE - Needs community contribution
 * CONTRIBUTOR: [Your name here]
 * LAST UPDATED: [Date]
 */

const SNS24Config = {
  providerName: 'SNS 24',
  country: 'PT',

  urlPatterns: [
    'sns24.gov.pt',
    'servicos.min-saude.pt',
    'area-utente.min-saude.pt'
  ],

  selectors: {
    journalContainer: '.registos-saude, .health-records, main',
    journalEntry: '.registo-item, .entry, article',
    loadMoreButton: '.carregar-mais, .load-more',
    expandButton: '.expand, .expandir, .accordion',
    dateElement: '.data, .date, time',
    titleElement: '.titulo, .title, h3',
    categoryElement: '.categoria, .tipo, .badge',
    providerElement: '.unidade-saude, .provider',
    contentElement: '.conteudo, .content, .details',
    patientName: '.nome-utente, .user-name',
    loginIndicators: [
      '.terminar-sessao',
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
      'jan': '01', 'janeiro': '01',
      'fev': '02', 'fevereiro': '02',
      'mar': '03', 'março': '03',
      'abr': '04', 'abril': '04',
      'mai': '05', 'maio': '05',
      'jun': '06', 'junho': '06',
      'jul': '07', 'julho': '07',
      'ago': '08', 'agosto': '08',
      'set': '09', 'setembro': '09',
      'out': '10', 'outubro': '10',
      'nov': '11', 'novembro': '11',
      'dez': '12', 'dezembro': '12'
    },

    datePatterns: [
      /(\d{4}-\d{2}-\d{2})/,
      /(\d{1,2})\/(\d{1,2})\/(\d{4})/,
      /(\d{1,2})\s+de\s+(jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez)[a-zç]*\.?\s+de\s+(\d{4})/i
    ],

    timePatterns: [
      /às\s*(\d{1,2}:\d{2})/i,
      /(\d{1,2}:\d{2})/
    ],

    statusKeywords: {
      'novo': 'New',
      'assinado': 'Signed',
      'não assinado': 'Unsigned',
      'concluído': 'Completed'
    },

    categoryKeywords: [
      'Consulta',
      'Internamento',
      'Urgência',
      'Análises',
      'Receita',
      'Vacinação',
      'Diagnóstico',
      'Alergia',
      'Medicação'
    ],

    providerKeywords: [
      'hospital',
      'centro de saúde',
      'clínica',
      'uls',
      'ars'
    ],

    tagKeywords: [
      'urgente',
      'consulta',
      'receita',
      'vacina',
      'análises'
    ]
  },

  personPatterns: [
    /(?:Dr\.|Dra\.|Médico|Enfermeiro)\.?\s*([^(,\n]+)/i
  ],

  rolePatterns: [
    /\(([^)]+)\)/
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = SNS24Config;
} else {
  window.SNS24Config = SNS24Config;
}
