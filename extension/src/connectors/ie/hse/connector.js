/**
 * Ireland - HSE Connector
 */

const ConnectorHSE = createConnectorClass(HSEConfig);

if (typeof ConnectorRegistry !== 'undefined') {
  ConnectorRegistry.registerConnector(ConnectorHSE);
} else {
  window.addEventListener('DOMContentLoaded', () => {
    if (typeof ConnectorRegistry !== 'undefined') {
      ConnectorRegistry.registerConnector(ConnectorHSE);
    }
  });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = ConnectorHSE;
} else {
  window.ConnectorHSE = ConnectorHSE;
}
