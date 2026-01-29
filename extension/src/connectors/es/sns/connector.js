/**
 * Spain - SNS Connector
 */

const ConnectorSNS = createConnectorClass(SNSConfig);

if (typeof ConnectorRegistry !== 'undefined') {
  ConnectorRegistry.registerConnector(ConnectorSNS);
} else {
  window.addEventListener('DOMContentLoaded', () => {
    if (typeof ConnectorRegistry !== 'undefined') {
      ConnectorRegistry.registerConnector(ConnectorSNS);
    }
  });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = ConnectorSNS;
} else {
  window.ConnectorSNS = ConnectorSNS;
}
