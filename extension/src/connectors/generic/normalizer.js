/**
 * Generic Normalizer
 *
 * Converts raw scraped data into EIR standard format.
 * Configurable for different locales and healthcare systems.
 */

class GenericNormalizer {
  constructor(config = {}) {
    this.config = {
      // Month names mapping for date parsing
      monthNames: config.monthNames || {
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
      // Time extraction patterns
      timePatterns: config.timePatterns || [
        /(\d{1,2}:\d{2})/,
        /(\d{1,2}\.\d{2})/,
      ],
      // Status keywords mapping (local language -> normalized)
      statusKeywords: config.statusKeywords || {
        'new': 'New',
        'signed': 'Signed',
        'unsigned': 'Unsigned',
        'completed': 'Completed',
        'pending': 'Pending'
      },
      // Person extraction patterns
      personPatterns: config.personPatterns || [
        /(?:by|von|par|door|af|av)\s+([^(,]+)/i,
        /(?:doctor|dr\.|physician|nurse)\.?\s+([^(,]+)/i
      ],
      // Role extraction patterns
      rolePatterns: config.rolePatterns || [
        /\(([^)]+)\)/,
        /,\s*([^,]+)$/
      ],
      // Tag keywords
      tagKeywords: config.tagKeywords || [],
      // Country code
      country: config.country || 'XX',
      // Provider name
      providerName: config.providerName || 'Unknown Portal',
      ...config
    };
  }

  /**
   * Format date to ISO format (YYYY-MM-DD)
   * @param {string} dateString
   * @returns {string}
   */
  formatDate(dateString) {
    if (!dateString) return 'Unknown';

    const clean = dateString.replace(/\s+/g, ' ').trim();

    // ISO format already
    const isoMatch = clean.match(/(\d{4}-\d{2}-\d{2})/);
    if (isoMatch) return isoMatch[1];

    // European format: DD.MM.YYYY or DD/MM/YYYY
    const euroMatch = clean.match(/(\d{1,2})[.\/](\d{1,2})[.\/](\d{4})/);
    if (euroMatch) {
      const [, day, month, year] = euroMatch;
      return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
    }

    // Month name format: "17 mar 2025" or "March 17, 2025"
    const monthNamePattern = new RegExp(
      `(\\d{1,2})\\s+(${Object.keys(this.config.monthNames).join('|')})\\s+(\\d{4})`,
      'i'
    );
    const monthMatch = clean.match(monthNamePattern);
    if (monthMatch) {
      const [, day, month, year] = monthMatch;
      const monthNum = this.config.monthNames[month.toLowerCase()];
      if (monthNum) {
        return `${year}-${monthNum}-${day.padStart(2, '0')}`;
      }
    }

    // Alternative: "March 17, 2025"
    const altMonthPattern = new RegExp(
      `(${Object.keys(this.config.monthNames).join('|')})\\s+(\\d{1,2}),?\\s+(\\d{4})`,
      'i'
    );
    const altMatch = clean.match(altMonthPattern);
    if (altMatch) {
      const [, month, day, year] = altMatch;
      const monthNum = this.config.monthNames[month.toLowerCase()];
      if (monthNum) {
        return `${year}-${monthNum}-${day.padStart(2, '0')}`;
      }
    }

    return 'Unknown';
  }

  /**
   * Extract time from text
   * @param {string} text
   * @returns {string}
   */
  extractTime(text) {
    if (!text) return 'Unknown';

    for (const pattern of this.config.timePatterns) {
      const match = text.match(pattern);
      if (match) {
        return match[1].replace('.', ':');
      }
    }

    return 'Unknown';
  }

  /**
   * Extract status from text
   * @param {string} text
   * @returns {string}
   */
  extractStatus(text) {
    if (!text) return 'Unknown';

    const lower = text.toLowerCase();
    for (const [keyword, status] of Object.entries(this.config.statusKeywords)) {
      if (lower.includes(keyword.toLowerCase())) {
        return status;
      }
    }

    return 'Unknown';
  }

  /**
   * Extract responsible person name from text
   * @param {string} text
   * @returns {string}
   */
  extractPerson(text) {
    if (!text) return 'Unknown';

    for (const pattern of this.config.personPatterns) {
      const match = text.match(pattern);
      if (match) {
        return match[1].trim();
      }
    }

    return 'Unknown';
  }

  /**
   * Extract role from text
   * @param {string} text
   * @returns {string}
   */
  extractRole(text) {
    if (!text) return 'Unknown';

    for (const pattern of this.config.rolePatterns) {
      const match = text.match(pattern);
      if (match) {
        return match[1].trim();
      }
    }

    return 'Unknown';
  }

  /**
   * Extract region/location from provider string
   * @param {string} source
   * @returns {string}
   */
  extractRegion(source) {
    if (!source) return 'Unknown';

    // Look for common patterns
    const regionPatterns = [
      /Region\s+([^,]+)/i,
      /District\s+([^,]+)/i,
      /Province\s+([^,]+)/i,
      /County\s+([^,]+)/i,
      /,\s*([^,]+)$/
    ];

    for (const pattern of regionPatterns) {
      const match = source.match(pattern);
      if (match) {
        return match[1].trim();
      }
    }

    return 'Unknown';
  }

  /**
   * Generate summary for entry
   * @param {Object} entry
   * @returns {string}
   */
  generateSummary(entry) {
    if (entry.category && entry.title) {
      return `${entry.category} - ${entry.title}`;
    }
    return entry.category || entry.title || 'Journal Entry';
  }

  /**
   * Extract notes from text content
   * @param {string} text
   * @returns {Array<string>}
   */
  extractNotes(text) {
    if (!text) return [];

    const notes = [];
    const lines = text.split('\n').map(l => l.trim()).filter(l => l);

    for (const line of lines) {
      if (line.includes(':') && !line.includes('http') && line.length > 10 && line.length < 500) {
        notes.push(line);
      }
    }

    return notes.slice(0, 10);
  }

  /**
   * Generate tags for entry
   * @param {Object} entry
   * @returns {Array<string>}
   */
  generateTags(entry) {
    const tags = new Set();

    if (entry.category) {
      tags.add(entry.category.toLowerCase());
    }

    const text = (entry.text || '').toLowerCase();
    for (const keyword of this.config.tagKeywords) {
      if (text.includes(keyword.toLowerCase())) {
        tags.add(keyword.toLowerCase());
      }
    }

    return [...tags];
  }

  /**
   * Normalize a single entry to EIR format
   * @param {Object} rawEntry
   * @param {number} index
   * @returns {Object}
   */
  normalizeEntry(rawEntry, index) {
    return {
      id: `entry_${String(index + 1).padStart(3, '0')}`,
      date: this.formatDate(rawEntry.date),
      time: this.extractTime(rawEntry.text),
      category: rawEntry.category || 'Unknown',
      type: rawEntry.title || 'Unknown',
      provider: {
        name: rawEntry.source || 'Unknown',
        region: this.extractRegion(rawEntry.source),
        location: rawEntry.source || 'Unknown'
      },
      status: this.extractStatus(rawEntry.text),
      responsible_person: {
        name: this.extractPerson(rawEntry.text),
        role: this.extractRole(rawEntry.text)
      },
      content: {
        summary: this.generateSummary(rawEntry),
        details: rawEntry.text ? rawEntry.text.substring(0, 500) + (rawEntry.text.length > 500 ? '...' : '') : '',
        notes: this.extractNotes(rawEntry.text)
      },
      attachments: [],
      tags: this.generateTags(rawEntry),
      text: rawEntry.text
    };
  }

  /**
   * Normalize array of entries
   * @param {Array} rawEntries
   * @returns {Array}
   */
  normalize(rawEntries) {
    return rawEntries.map((entry, index) => this.normalizeEntry(entry, index));
  }
}

// Export
if (typeof module !== 'undefined' && module.exports) {
  module.exports = GenericNormalizer;
} else {
  window.GenericNormalizer = GenericNormalizer;
}
