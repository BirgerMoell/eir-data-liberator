/**
 * Poland - IKP (Internetowe Konto Pacjenta) Configuration
 *
 * National health portal: https://pacjent.gov.pl
 * Also known as mojeIKP app
 *
 * STATUS: TEMPLATE - Needs community contribution
 * CONTRIBUTOR: [Your name here]
 * LAST UPDATED: [Date]
 */

const IKPConfig = {
  providerName: 'IKP Poland',
  country: 'PL',

  urlPatterns: [
    'pacjent.gov.pl',
    'ikp.gov.pl',
    'ezdrowie.gov.pl'
  ],

  selectors: {
    journalContainer: '.dokumenty-medyczne, .health-records, main',
    journalEntry: '.dokument-item, .wpis, article',
    loadMoreButton: '.załaduj-więcej, .load-more, button[class*="więcej"]',
    expandButton: '.expand, .rozwiń, .accordion',
    dateElement: '.data, .date, time',
    titleElement: '.tytuł, .title, h3',
    categoryElement: '.kategoria, .typ, .badge',
    providerElement: '.placówka, .lekarz, .provider',
    contentElement: '.treść, .content, .details',
    patientName: '.imię-pacjenta, .user-name',
    loginIndicators: [
      '.wyloguj',
      '[href*="logout"]',
      '.user-menu',
      '.mój-profil'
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
      'sty': '01', 'styczeń': '01', 'stycznia': '01',
      'lut': '02', 'luty': '02', 'lutego': '02',
      'mar': '03', 'marzec': '03', 'marca': '03',
      'kwi': '04', 'kwiecień': '04', 'kwietnia': '04',
      'maj': '05', 'maja': '05',
      'cze': '06', 'czerwiec': '06', 'czerwca': '06',
      'lip': '07', 'lipiec': '07', 'lipca': '07',
      'sie': '08', 'sierpień': '08', 'sierpnia': '08',
      'wrz': '09', 'wrzesień': '09', 'września': '09',
      'paź': '10', 'październik': '10', 'października': '10',
      'lis': '11', 'listopad': '11', 'listopada': '11',
      'gru': '12', 'grudzień': '12', 'grudnia': '12'
    },

    datePatterns: [
      /(\d{4}-\d{2}-\d{2})/,
      /(\d{1,2})\.(\d{1,2})\.(\d{4})/,
      /(\d{1,2})\s+(sty|lut|mar|kwi|maj|cze|lip|sie|wrz|paź|lis|gru)[a-ząćęłńóśźż]*\.?\s*(\d{4})/i
    ],

    timePatterns: [
      /godz\.?\s*(\d{1,2}:\d{2})/i,
      /(\d{1,2}:\d{2})/
    ],

    statusKeywords: {
      'nowy': 'New', 'nowe': 'New',
      'podpisany': 'Signed', 'podpisane': 'Signed',
      'niepodpisany': 'Unsigned',
      'zakończony': 'Completed', 'zakończone': 'Completed'
    },

    categoryKeywords: [
      'Wizyta',
      'Hospitalizacja',
      'SOR',
      'Badania laboratoryjne',
      'Recepta',
      'Szczepienie',
      'Diagnoza',
      'Alergia',
      'Leczenie',
      'Wynik',
      'Skierowanie'
    ],

    providerKeywords: [
      'szpital',
      'przychodnia',
      'klinika',
      'poradnia',
      'gabinet',
      'centrum medyczne'
    ],

    tagKeywords: [
      'pilne',
      'wizyta',
      'recepta',
      'szczepionka',
      'badanie krwi',
      'rtg',
      'usg'
    ]
  },

  personPatterns: [
    /(?:Dr|Lek\.|Lekarz|Pielęgniarka)\.?\s*([^(,\n]+)/i,
    /(?:przez|wystawił)\s+([^(,\n]+)/i
  ],

  rolePatterns: [
    /\(([^)]+)\)/,
    /,\s*(Lekarz|Pielęgniarka|Specjalista)/i
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = IKPConfig;
} else {
  window.IKPConfig = IKPConfig;
}
