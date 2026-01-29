/**
 * Denmark - Sundhed.dk Connector
 */

const ConnectorSundhed = createConnectorClass(SundhedConfig);

if (typeof ConnectorRegistry !== 'undefined') {
  ConnectorRegistry.registerConnector(ConnectorSundhed);
} else {
  window.addEventListener('DOMContentLoaded', () => {
    if (typeof ConnectorRegistry !== 'undefined') {
      ConnectorRegistry.registerConnector(ConnectorSundhed);
    }
  });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = ConnectorSundhed;
} else {
  window.ConnectorSundhed = ConnectorSundhed;
}
