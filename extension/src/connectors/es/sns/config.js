/**
 * Spain - Sistema Nacional de Salud Configuration
 *
 * Spain has decentralized health portals by autonomous community.
 * This config covers common patterns across regional portals.
 *
 * Regional portals include:
 * - Andalusia: ClicSalud+ (clicsalud.es)
 * - Catalonia: La Meva Salut (lamevasalut.cat)
 * - Madrid: Portal Salud (saludmadrid.org)
 * - Valencia: GVA Salut (san.gva.es)
 *
 * STATUS: TEMPLATE - Needs community contribution
 * CONTRIBUTOR: [Your name here]
 * LAST UPDATED: [Date]
 */

const SNSConfig = {
  providerName: 'SNS España',
  country: 'ES',

  urlPatterns: [
    'clicsalud.es',
    'lamevasalut.cat',
    'saludmadrid.org',
    'san.gva.es',
    'osakidetza.euskadi.eus',
    'saludasturias.es',
    'salud.navarra.es',
    'sergas.es',
    'sacyl.es'
  ],

  selectors: {
    journalContainer: '.historial-clinico, .registros, main',
    journalEntry: '.registro-item, .visita-item, article',
    loadMoreButton: '.cargar-mas, .ver-mas, button[class*="más"]',
    expandButton: '.expand, .desplegar, .accordion',
    dateElement: '.fecha, .date, time',
    titleElement: '.titulo, .title, h3',
    categoryElement: '.categoria, .tipo, .badge',
    providerElement: '.centro, .medico, .provider',
    contentElement: '.contenido, .content, .details',
    patientName: '.nombre-paciente, .user-name',
    loginIndicators: [
      '.cerrar-sesion',
      '[href*="logout"]',
      '.user-menu',
      '.mi-perfil'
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
      'ene': '01', 'enero': '01',
      'feb': '02', 'febrero': '02',
      'mar': '03', 'marzo': '03',
      'abr': '04', 'abril': '04',
      'may': '05', 'mayo': '05',
      'jun': '06', 'junio': '06',
      'jul': '07', 'julio': '07',
      'ago': '08', 'agosto': '08',
      'sep': '09', 'septiembre': '09',
      'oct': '10', 'octubre': '10',
      'nov': '11', 'noviembre': '11',
      'dic': '12', 'diciembre': '12'
    },

    datePatterns: [
      /(\d{4}-\d{2}-\d{2})/,
      /(\d{1,2})\/(\d{1,2})\/(\d{4})/,
      /(\d{1,2})\s+de\s+(ene|feb|mar|abr|may|jun|jul|ago|sep|oct|nov|dic)[a-z]*\.?\s+de\s+(\d{4})/i
    ],

    timePatterns: [
      /a las\s*(\d{1,2}:\d{2})/i,
      /(\d{1,2}:\d{2})/
    ],

    statusKeywords: {
      'nuevo': 'New',
      'firmado': 'Signed',
      'sin firmar': 'Unsigned',
      'completado': 'Completed',
      'en curso': 'In Progress'
    },

    categoryKeywords: [
      'Consulta',
      'Hospitalización',
      'Urgencias',
      'Análisis',
      'Receta',
      'Vacunación',
      'Diagnóstico',
      'Alergia',
      'Tratamiento',
      'Informe',
      'Radiología'
    ],

    providerKeywords: [
      'hospital',
      'centro de salud',
      'clínica',
      'ambulatorio',
      'servicio de salud'
    ],

    tagKeywords: [
      'urgencia',
      'consulta',
      'receta',
      'vacuna',
      'análisis',
      'radiografía',
      'ecografía'
    ]
  },

  personPatterns: [
    /(?:Dr\.|Dra\.|Médico|Enfermero)\.?\s*([^(,\n]+)/i,
    /(?:por|atendido por)\s+([^(,\n]+)/i
  ],

  rolePatterns: [
    /\(([^)]+)\)/,
    /,\s*(Médico|Enfermero|Especialista)/i
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = SNSConfig;
} else {
  window.SNSConfig = SNSConfig;
}
