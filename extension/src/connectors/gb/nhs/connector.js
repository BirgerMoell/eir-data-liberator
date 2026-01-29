/**
 * United Kingdom - NHS App Connector
 */

const ConnectorNHS = createConnectorClass(NHSConfig);

if (typeof ConnectorRegistry !== 'undefined') {
  ConnectorRegistry.registerConnector(ConnectorNHS);
} else {
  window.addEventListener('DOMContentLoaded', () => {
    if (typeof ConnectorRegistry !== 'undefined') {
      ConnectorRegistry.registerConnector(ConnectorNHS);
    }
  });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = ConnectorNHS;
} else {
  window.ConnectorNHS = ConnectorNHS;
}
