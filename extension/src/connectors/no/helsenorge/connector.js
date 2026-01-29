/**
 * Norway - Helsenorge Connector
 *
 * Connects to helsenorge.no patient portal.
 * Uses the configurable connector system with Norwegian-specific settings.
 */

const ConnectorHelsenorge = createConnectorClass(HelsenorgeConfig);

// Register with the connector registry
if (typeof ConnectorRegistry !== 'undefined') {
  ConnectorRegistry.registerConnector(ConnectorHelsenorge);
} else {
  window.addEventListener('DOMContentLoaded', () => {
    if (typeof ConnectorRegistry !== 'undefined') {
      ConnectorRegistry.registerConnector(ConnectorHelsenorge);
    }
  });
}

// Export
if (typeof module !== 'undefined' && module.exports) {
  module.exports = ConnectorHelsenorge;
} else {
  window.ConnectorHelsenorge = ConnectorHelsenorge;
}
