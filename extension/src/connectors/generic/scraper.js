/**
 * Generic Scraper
 *
 * Provides common scraping utilities that work across healthcare portals.
 * Country-specific connectors can use these helpers or override as needed.
 */

class GenericScraper {
  constructor(config = {}) {
    this.config = {
      // Selectors for common elements
      selectors: {
        journalContainer: config.selectors?.journalContainer || '#journal-container, .journal-list, .records-list, [data-records], main',
        journalEntry: config.selectors?.journalEntry || '.journal-entry, .record-item, .entry, [data-entry]',
        loadMoreButton: config.selectors?.loadMoreButton || '.load-more, [data-load-more], .show-more, button[class*="load"]',
        expandButton: config.selectors?.expandButton || '.expand, .toggle, [data-expand], .accordion-toggle',
        dateElement: config.selectors?.dateElement || '.date, .timestamp, [data-date], time',
        titleElement: config.selectors?.titleElement || '.title, h3, h4, .entry-title, [data-title]',
        categoryElement: config.selectors?.categoryElement || '.category, .type, .badge, [data-category]',
        providerElement: config.selectors?.providerElement || '.provider, .source, .facility, [data-provider]',
        contentElement: config.selectors?.contentElement || '.content, .details, .body, [data-content]',
        patientName: config.selectors?.patientName || '.patient-name, .user-name, [data-patient]',
        loginIndicators: config.selectors?.loginIndicators || ['.logout', '.user-menu', '.profile', '[data-user]']
      },
      // Timing configuration
      timing: {
        waitForData: config.timing?.waitForData || 10000,
        loadMoreDelay: config.timing?.loadMoreDelay || 2000,
        expandDelay: config.timing?.expandDelay || 100,
        maxLoadMoreClicks: config.timing?.maxLoadMoreClicks || 50
      },
      // Date patterns for this locale
      datePatterns: config.datePatterns || [
        /(\d{4}-\d{2}-\d{2})/,  // ISO format
        /(\d{1,2})\/(\d{1,2})\/(\d{4})/,  // DD/MM/YYYY or MM/DD/YYYY
        /(\d{1,2})\.(\d{1,2})\.(\d{4})/,  // DD.MM.YYYY
      ],
      // Month names in local language (for parsing)
      monthNames: config.monthNames || {
        'jan': '01', 'feb': '02', 'mar': '03', 'apr': '04', 'may': '05', 'jun': '06',
        'jul': '07', 'aug': '08', 'sep': '09', 'oct': '10', 'nov': '11', 'dec': '12'
      },
      // Category keywords in local language
      categoryKeywords: config.categoryKeywords || [],
      // Provider keywords in local language
      providerKeywords: config.providerKeywords || [],
      ...config
    };
  }

  /**
   * Wait for journal data to load
   * @returns {Promise<void>}
   */
  async waitForJournalData() {
    return new Promise((resolve) => {
      const { journalContainer } = this.config.selectors;
      const { waitForData } = this.config.timing;

      const checkForData = () => {
        const container = document.querySelector(journalContainer);
        if (container && container.children.length > 0) {
          console.log('GenericScraper: Journal data loaded');
          resolve();
        } else {
          console.log('GenericScraper: Waiting for journal data...');
          setTimeout(checkForData, 1000);
        }
      };

      checkForData();

      // Timeout fallback
      setTimeout(() => {
        console.log('GenericScraper: Timeout reached, proceeding with available data');
        resolve();
      }, waitForData);
    });
  }

  /**
   * Load all entries by clicking "Load More" button repeatedly
   * @returns {Promise<void>}
   */
  async loadAllEntries() {
    console.log('GenericScraper: Loading all available entries...');

    const { loadMoreButton } = this.config.selectors;
    const { loadMoreDelay, maxLoadMoreClicks } = this.config.timing;

    let clicks = 0;

    while (clicks < maxLoadMoreClicks) {
      const button = document.querySelector(loadMoreButton);

      if (!button || button.offsetParent === null || button.disabled) {
        console.log('GenericScraper: No more entries to load');
        break;
      }

      try {
        console.log(`GenericScraper: Clicking load more (${clicks + 1})`);
        button.click();
        clicks++;
        await this.delay(loadMoreDelay);
      } catch (error) {
        console.log('GenericScraper: Error clicking load more:', error);
        break;
      }
    }

    console.log(`GenericScraper: Finished loading after ${clicks} clicks`);
  }

  /**
   * Get all journal entries from the page
   * @returns {Promise<Array>}
   */
  async getAllEntries() {
    const entries = [];
    const { journalEntry, expandButton } = this.config.selectors;
    const { expandDelay } = this.config.timing;

    const entryElements = document.querySelectorAll(journalEntry);
    console.log(`GenericScraper: Found ${entryElements.length} entries`);

    for (let i = 0; i < entryElements.length; i++) {
      const element = entryElements[i];

      try {
        // Try to expand the entry
        const expander = element.querySelector(expandButton);
        if (expander) {
          expander.click();
          await this.delay(expandDelay);
        }

        const content = this.extractEntryContent(element);
        if (content) {
          entries.push(content);
        }
      } catch (error) {
        console.log(`GenericScraper: Error processing entry ${i + 1}:`, error);
      }
    }

    console.log(`GenericScraper: Extracted ${entries.length} entries`);
    return entries;
  }

  /**
   * Extract content from a single entry element
   * @param {HTMLElement} element
   * @returns {Object|null}
   */
  extractEntryContent(element) {
    const { dateElement, titleElement, categoryElement, providerElement, contentElement } = this.config.selectors;

    const content = {
      date: '',
      title: '',
      text: '',
      category: '',
      source: '',
      details: '',
      rawHtml: element.innerHTML
    };

    // Get full text content
    content.text = (element.textContent || element.innerText || '').trim();

    // Extract date
    const dateEl = element.querySelector(dateElement);
    if (dateEl) {
      content.date = dateEl.textContent.trim();
    } else {
      content.date = this.extractDateFromText(content.text);
    }

    // Extract title
    const titleEl = element.querySelector(titleElement);
    if (titleEl) {
      content.title = titleEl.textContent.trim();
    }

    // Extract category
    const categoryEl = element.querySelector(categoryElement);
    if (categoryEl) {
      content.category = categoryEl.textContent.trim();
    } else {
      content.category = this.extractCategoryFromText(content.text);
    }

    // Extract provider/source
    const providerEl = element.querySelector(providerElement);
    if (providerEl) {
      content.source = providerEl.textContent.trim();
    } else {
      content.source = this.extractProviderFromText(content.text);
    }

    // Extract detailed content
    const contentEl = element.querySelector(contentElement);
    if (contentEl) {
      content.details = contentEl.textContent.trim();
    }

    // Only return if we have meaningful content
    if (content.text && content.text.length > 10) {
      return content;
    }

    return null;
  }

  /**
   * Extract date from text using configured patterns
   * @param {string} text
   * @returns {string}
   */
  extractDateFromText(text) {
    if (!text) return '';

    // Try each date pattern
    for (const pattern of this.config.datePatterns) {
      const match = text.match(pattern);
      if (match) {
        return match[0];
      }
    }

    // Try month name patterns
    const monthPattern = new RegExp(
      `(\\d{1,2})\\s+(${Object.keys(this.config.monthNames).join('|')})\\s+(\\d{4})`,
      'i'
    );
    const monthMatch = text.match(monthPattern);
    if (monthMatch) {
      return monthMatch[0];
    }

    return '';
  }

  /**
   * Extract category from text using configured keywords
   * @param {string} text
   * @returns {string}
   */
  extractCategoryFromText(text) {
    if (!text) return '';

    for (const keyword of this.config.categoryKeywords) {
      if (text.toLowerCase().includes(keyword.toLowerCase())) {
        return keyword;
      }
    }

    return '';
  }

  /**
   * Extract provider from text using configured keywords
   * @param {string} text
   * @returns {string}
   */
  extractProviderFromText(text) {
    if (!text) return '';

    const lines = text.split('\n');
    for (const line of lines) {
      for (const keyword of this.config.providerKeywords) {
        if (line.toLowerCase().includes(keyword.toLowerCase())) {
          return line.trim();
        }
      }
    }

    return '';
  }

  /**
   * Get patient name from page
   * @returns {string}
   */
  getPatientName() {
    const { patientName } = this.config.selectors;
    const element = document.querySelector(patientName);
    return element ? element.textContent.trim() : 'Unknown';
  }

  /**
   * Check if user is authenticated
   * @returns {boolean}
   */
  isAuthenticated() {
    const { loginIndicators } = this.config.selectors;
    const indicators = Array.isArray(loginIndicators) ? loginIndicators : [loginIndicators];

    for (const selector of indicators) {
      if (document.querySelector(selector)) {
        return true;
      }
    }

    // Also check URL doesn't contain login/auth
    const url = window.location.href.toLowerCase();
    return !url.includes('login') && !url.includes('auth') && !url.includes('signin');
  }

  /**
   * Utility: delay execution
   * @param {number} ms
   * @returns {Promise<void>}
   */
  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

// Export
if (typeof module !== 'undefined' && module.exports) {
  module.exports = GenericScraper;
} else {
  window.GenericScraper = GenericScraper;
}
