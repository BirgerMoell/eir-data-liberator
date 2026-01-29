/**
 * Portugal - SNS 24 Connector
 */

const ConnectorSNS24 = createConnectorClass(SNS24Config);

if (typeof ConnectorRegistry !== 'undefined') {
  ConnectorRegistry.registerConnector(ConnectorSNS24);
} else {
  window.addEventListener('DOMContentLoaded', () => {
    if (typeof ConnectorRegistry !== 'undefined') {
      ConnectorRegistry.registerConnector(ConnectorSNS24);
    }
  });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = ConnectorSNS24;
} else {
  window.ConnectorSNS24 = ConnectorSNS24;
}
