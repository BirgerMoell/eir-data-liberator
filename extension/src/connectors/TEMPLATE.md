# Connector Template Guide

This guide explains how to create or improve a healthcare portal connector for Eir Data Liberator.

## Quick Start (5 minutes)

Most connectors can be created by simply updating a configuration file. No coding required!

### Step 1: Find Your Country's Config File

Look in `extension/src/connectors/{country-code}/{portal-name}/config.js`

Example paths:
- Norway: `no/helsenorge/config.js`
- Germany: `de/epa/config.js`
- France: `fr/monespacesante/config.js`

### Step 2: Update the Selectors

1. Log into your health portal
2. Open browser DevTools (F12 or right-click → Inspect)
3. Find the CSS selectors for key elements
4. Update the config file

### Step 3: Test and Submit PR

1. Load the extension in Chrome (`chrome://extensions` → Developer mode → Load unpacked)
2. Navigate to your health portal
3. Verify the download button appears and works
4. Submit a pull request!

---

## Configuration Reference

### Basic Structure

```javascript
const YourPortalConfig = {
  // Required: Identification
  providerName: 'Portal Name',      // Human-readable name
  country: 'XX',                    // ISO 3166-1 alpha-2 code

  // Required: URL patterns that activate this connector
  urlPatterns: [
    'portal.example.com',           // Simple string match
    /portal\.example\.\w+/          // Or regex for complex patterns
  ],

  // Required: DOM selectors
  selectors: { /* see below */ },

  // Optional: Timing (usually defaults work)
  timing: { /* see below */ },

  // Required: Locale settings
  locale: { /* see below */ }
};
```

### Selectors Configuration

These CSS selectors tell the scraper where to find data on the page:

```javascript
selectors: {
  // Container holding all journal entries
  journalContainer: '.journal-list, #records, main',

  // Individual journal entry elements
  journalEntry: '.entry-item, article, [data-entry]',

  // "Load more" button (for pagination)
  loadMoreButton: '.load-more, button.show-more',

  // Button to expand entry details
  expandButton: '.expand, .toggle, .accordion-trigger',

  // Date display within each entry
  dateElement: '.date, time, [data-date]',

  // Entry title/heading
  titleElement: '.title, h3, h4, .entry-heading',

  // Category/type badge
  categoryElement: '.category, .badge, .type-label',

  // Healthcare provider name
  providerElement: '.provider, .facility, .source',

  // Main content area
  contentElement: '.content, .body, .details',

  // Patient name display (for metadata)
  patientName: '.user-name, .patient-name, .profile-name',

  // Elements indicating user is logged in
  loginIndicators: [
    '.logout-button',
    '[href*="logout"]',
    '.user-menu'
  ]
}
```

**Tips for finding selectors:**
1. Right-click an element → Inspect
2. Look for unique class names or data attributes
3. Test selectors in console: `document.querySelectorAll('.your-selector')`
4. Use multiple selectors separated by commas for fallbacks

### Locale Configuration

Customize for your country's language and date formats:

```javascript
locale: {
  // Month names in local language (lowercase)
  monthNames: {
    'jan': '01', 'january': '01',
    'feb': '02', 'february': '02',
    // ... add all months
  },

  // Date patterns to recognize (regex)
  datePatterns: [
    /(\d{4}-\d{2}-\d{2})/,           // ISO: 2024-03-15
    /(\d{1,2})\.(\d{1,2})\.(\d{4})/, // European: 15.03.2024
    /(\d{1,2})\/(\d{1,2})\/(\d{4})/, // Slash: 15/03/2024
  ],

  // Time patterns
  timePatterns: [
    /(\d{1,2}:\d{2})/,               // Standard: 14:30
    /kl\.?\s*(\d{1,2}:\d{2})/i,      // With prefix: kl 14:30
  ],

  // Status keywords (local → English)
  statusKeywords: {
    'new': 'New',
    'signed': 'Signed',
    'completed': 'Completed'
  },

  // Category keywords to look for
  categoryKeywords: [
    'Visit',
    'Hospital',
    'Lab results',
    'Prescription'
  ],

  // Provider keywords to identify facilities
  providerKeywords: [
    'hospital',
    'clinic',
    'medical center'
  ],

  // Keywords for auto-tagging
  tagKeywords: [
    'emergency',
    'vaccination',
    'prescription'
  ]
}
```

### Timing Configuration

Usually defaults work well, but can be adjusted if needed:

```javascript
timing: {
  waitForData: 10000,      // Max ms to wait for data to load
  loadMoreDelay: 2000,     // Ms between "load more" clicks
  expandDelay: 150,        // Ms to wait after expanding entry
  maxLoadMoreClicks: 50    // Maximum pagination clicks
}
```

---

## File Structure

For a new connector, create these files:

```
extension/src/connectors/{country}/{portal}/
├── config.js      # Configuration (REQUIRED)
└── connector.js   # Connector registration (REQUIRED)
```

### Minimal connector.js

```javascript
/**
 * {Country} - {Portal Name} Connector
 */

const Connector{Name} = createConnectorClass({PortalName}Config);

if (typeof ConnectorRegistry !== 'undefined') {
  ConnectorRegistry.registerConnector(Connector{Name});
} else {
  window.addEventListener('DOMContentLoaded', () => {
    if (typeof ConnectorRegistry !== 'undefined') {
      ConnectorRegistry.registerConnector(Connector{Name});
    }
  });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = Connector{Name};
} else {
  window.Connector{Name} = Connector{Name};
}
```

---

## Adding to manifest.json

After creating your connector, update `extension/manifest.json`:

1. Add URL patterns to `host_permissions`:
```json
"host_permissions": [
  "https://*.yourportal.com/*"
]
```

2. Add URL patterns to `content_scripts.matches`:
```json
"matches": [
  "https://*.yourportal.com/*"
]
```

3. Add your JS files to `content_scripts.js`:
```json
"js": [
  "src/connectors/{country}/{portal}/config.js",
  "src/connectors/{country}/{portal}/connector.js"
]
```

---

## Advanced: Custom Scraping Logic

If the generic scraper doesn't work for your portal, you can create a custom scraper:

```javascript
// extension/src/connectors/{country}/{portal}/scraper.js

class CustomScraper extends GenericScraper {
  constructor() {
    super(YourPortalConfig);
  }

  // Override specific methods as needed
  async loadAllEntries() {
    // Custom pagination logic
  }

  extractEntryContent(element) {
    // Custom content extraction
  }
}
```

Then update your connector to use it:

```javascript
class CustomConnector extends ConfigurableConnector {
  constructor() {
    super(YourPortalConfig);
    this.scraper = new CustomScraper();
  }
}
```

---

## Testing Your Connector

1. **Load the extension**
   ```
   chrome://extensions → Developer mode → Load unpacked → select extension folder
   ```

2. **Navigate to your portal** and log in

3. **Check the console** (F12 → Console) for debug messages

4. **Verify the button appears** on the right side of the page

5. **Test the download** - click the button and verify output

### Debug Tips

Add console logs to see what's happening:
```javascript
// In browser console, test your selectors:
document.querySelectorAll('.your-selector')

// Check if connector is registered:
ConnectorRegistry.getAllConnectors()

// Test URL matching:
ConnectorRegistry.findConnector(window.location.href)
```

---

## Supported Countries

| Status | Country | Portal | Connector Path |
|--------|---------|--------|----------------|
| ✅ Working | Sweden | 1177.se | `se/1177/` |
| 🔧 Template | Norway | Helsenorge | `no/helsenorge/` |
| 🔧 Template | Denmark | Sundhed.dk | `dk/sundhed/` |
| 🔧 Template | Finland | Kanta | `fi/kanta/` |
| 🔧 Template | Estonia | Digilugu | `ee/digilugu/` |
| 🔧 Template | Germany | ePA | `de/epa/` |
| 🔧 Template | France | Mon Espace Santé | `fr/monespacesante/` |
| 🔧 Template | Netherlands | MijnGezondheid | `nl/mijngezondheid/` |
| 🔧 Template | Italy | FSE | `it/fse/` |
| 🔧 Template | Spain | SNS | `es/sns/` |
| 🔧 Template | Austria | ELGA | `at/elga/` |
| 🔧 Template | Belgium | MaSanté | `be/masante/` |
| 🔧 Template | Poland | IKP | `pl/ikp/` |

**Legend:** ✅ Working | 🔧 Template (needs selectors) | ❌ Not started

---

## Creating a New Country Connector

If your country isn't listed, create a new one:

1. Create the directory: `extension/src/connectors/{country-code}/{portal-name}/`
2. Copy an existing config.js as a starting point
3. Update all fields for your country/portal
4. Create the connector.js file
5. Update manifest.json with URLs and file paths
6. Test thoroughly
7. Submit a PR!

---

## Need Help?

1. **Open an issue** describing the portal you're working on
2. **Join the discussion** in existing country-specific issues
3. **Share screenshots** of the portal structure (redact personal data!)

We appreciate all contributions!
