/**
 * Estonia - Digilugu Connector
 */

const ConnectorDigilugu = createConnectorClass(DigiluguConfig);

if (typeof ConnectorRegistry !== 'undefined') {
  ConnectorRegistry.registerConnector(ConnectorDigilugu);
} else {
  window.addEventListener('DOMContentLoaded', () => {
    if (typeof ConnectorRegistry !== 'undefined') {
      ConnectorRegistry.registerConnector(ConnectorDigilugu);
    }
  });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = ConnectorDigilugu;
} else {
  window.ConnectorDigilugu = ConnectorDigilugu;
}
