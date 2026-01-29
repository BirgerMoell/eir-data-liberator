/**
 * Configurable Connector
 *
 * A configuration-driven connector that can be customized for any healthcare portal.
 * Contributors can create new connectors by providing a configuration object
 * without writing custom scraping code for simple cases.
 */

class ConfigurableConnector extends BaseConnector {
  /**
   * Create a configurable connector
   * @param {Object} config - Configuration object
   */
  constructor(config) {
    super();

    this.config = {
      // Required: Provider identification
      providerName: config.providerName || 'Unknown Portal',
      country: config.country || 'XX',
      urlPatterns: config.urlPatterns || [],

      // Selectors configuration
      selectors: {
        journalContainer: config.selectors?.journalContainer || '#journal-container, .journal-list, main',
        journalEntry: config.selectors?.journalEntry || '.journal-entry, .record-item, article',
        loadMoreButton: config.selectors?.loadMoreButton || '.load-more, [data-load-more]',
        expandButton: config.selectors?.expandButton || '.expand, .toggle, .accordion',
        dateElement: config.selectors?.dateElement || '.date, time, [data-date]',
        titleElement: config.selectors?.titleElement || '.title, h3, h4',
        categoryElement: config.selectors?.categoryElement || '.category, .type, .badge',
        providerElement: config.selectors?.providerElement || '.provider, .source, .facility',
        contentElement: config.selectors?.contentElement || '.content, .details, .body',
        patientName: config.selectors?.patientName || '.patient-name, .user-name',
        loginIndicators: config.selectors?.loginIndicators || ['.logout', '.user-menu', '.profile']
      },

      // Timing configuration
      timing: {
        waitForData: config.timing?.waitForData || 10000,
        loadMoreDelay: config.timing?.loadMoreDelay || 2000,
        expandDelay: config.timing?.expandDelay || 100,
        maxLoadMoreClicks: config.timing?.maxLoadMoreClicks || 50
      },

      // Locale configuration
      locale: {
        monthNames: config.locale?.monthNames || {
          'jan': '01', 'feb': '02', 'mar': '03', 'apr': '04', 'may': '05', 'jun': '06',
          'jul': '07', 'aug': '08', 'sep': '09', 'oct': '10', 'nov': '11', 'dec': '12'
        },
        datePatterns: config.locale?.datePatterns || [
          /(\d{4}-\d{2}-\d{2})/,
          /(\d{1,2})[.\/](\d{1,2})[.\/](\d{4})/
        ],
        timePatterns: config.locale?.timePatterns || [/(\d{1,2}:\d{2})/],
        statusKeywords: config.locale?.statusKeywords || {},
        categoryKeywords: config.locale?.categoryKeywords || [],
        providerKeywords: config.locale?.providerKeywords || [],
        tagKeywords: config.locale?.tagKeywords || []
      },

      // Person extraction patterns
      personPatterns: config.personPatterns || [
        /(?:by|von|par|door|af|av)\s+([^(,]+)/i
      ],
      rolePatterns: config.rolePatterns || [/\(([^)]+)\)/],

      ...config
    };

    // Initialize scraper and normalizer with config
    this.scraper = new GenericScraper({
      selectors: this.config.selectors,
      timing: this.config.timing,
      datePatterns: this.config.locale.datePatterns,
      monthNames: this.config.locale.monthNames,
      categoryKeywords: this.config.locale.categoryKeywords,
      providerKeywords: this.config.locale.providerKeywords
    });

    this.normalizer = new GenericNormalizer({
      monthNames: this.config.locale.monthNames,
      timePatterns: this.config.locale.timePatterns,
      statusKeywords: this.config.locale.statusKeywords,
      tagKeywords: this.config.locale.tagKeywords,
      personPatterns: this.config.personPatterns,
      rolePatterns: this.config.rolePatterns,
      country: this.config.country,
      providerName: this.config.providerName
    });
  }

  /**
   * Check if user is authenticated
   * @returns {boolean}
   */
  isAuthenticated() {
    return this.scraper.isAuthenticated();
  }

  /**
   * Wait for data to load
   * @returns {Promise<void>}
   */
  async waitForData() {
    return this.scraper.waitForJournalData();
  }

  /**
   * Scrape journal entries
   * @returns {Promise<Array>}
   */
  async scrape() {
    console.log(`${this.config.providerName}: Starting scrape...`);

    await this.waitForData();
    await this.scraper.loadAllEntries();
    const entries = await this.scraper.getAllEntries();

    console.log(`${this.config.providerName}: Scraped ${entries.length} entries`);
    return entries;
  }

  /**
   * Normalize scraped data
   * @param {Array} rawData
   * @returns {Array}
   */
  normalize(rawData) {
    console.log(`${this.config.providerName}: Normalizing data...`);
    const normalized = this.normalizer.normalize(rawData);
    console.log(`${this.config.providerName}: Normalized ${normalized.length} entries`);
    return normalized;
  }

  /**
   * Get patient metadata
   * @returns {Object}
   */
  getPatientMetadata() {
    return {
      name: this.scraper.getPatientName(),
      birth_date: null,
      personal_number: null
    };
  }
}

/**
 * Factory function to create a connector class from config
 * @param {Object} config
 * @returns {Class}
 */
function createConnectorClass(config) {
  // Create a new class that extends ConfigurableConnector
  const ConnectorClass = class extends ConfigurableConnector {
    static providerName = config.providerName;
    static country = config.country;
    static _urlPatterns = config.urlPatterns || [];

    constructor() {
      super(config);
    }

    static matches(url) {
      return this._urlPatterns.some(pattern => {
        if (typeof pattern === 'string') {
          return url.includes(pattern);
        } else if (pattern instanceof RegExp) {
          return pattern.test(url);
        }
        return false;
      });
    }
  };

  return ConnectorClass;
}

// Export
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { ConfigurableConnector, createConnectorClass };
} else {
  window.ConfigurableConnector = ConfigurableConnector;
  window.createConnectorClass = createConnectorClass;
}
