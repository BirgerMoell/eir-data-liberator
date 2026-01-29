/**
 * Poland - IKP Connector
 */

const ConnectorIKP = createConnectorClass(IKPConfig);

if (typeof ConnectorRegistry !== 'undefined') {
  ConnectorRegistry.registerConnector(ConnectorIKP);
} else {
  window.addEventListener('DOMContentLoaded', () => {
    if (typeof ConnectorRegistry !== 'undefined') {
      ConnectorRegistry.registerConnector(ConnectorIKP);
    }
  });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = ConnectorIKP;
} else {
  window.ConnectorIKP = ConnectorIKP;
}
