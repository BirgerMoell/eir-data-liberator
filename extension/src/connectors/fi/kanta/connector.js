/**
 * Finland - Kanta Connector
 */

const ConnectorKanta = createConnectorClass(KantaConfig);

if (typeof ConnectorRegistry !== 'undefined') {
  ConnectorRegistry.registerConnector(ConnectorKanta);
} else {
  window.addEventListener('DOMContentLoaded', () => {
    if (typeof ConnectorRegistry !== 'undefined') {
      ConnectorRegistry.registerConnector(ConnectorKanta);
    }
  });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = ConnectorKanta;
} else {
  window.ConnectorKanta = ConnectorKanta;
}
