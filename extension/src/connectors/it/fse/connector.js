/**
 * Italy - FSE Connector
 */

const ConnectorFSE = createConnectorClass(FSEConfig);

if (typeof ConnectorRegistry !== 'undefined') {
  ConnectorRegistry.registerConnector(ConnectorFSE);
} else {
  window.addEventListener('DOMContentLoaded', () => {
    if (typeof ConnectorRegistry !== 'undefined') {
      ConnectorRegistry.registerConnector(ConnectorFSE);
    }
  });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = ConnectorFSE;
} else {
  window.ConnectorFSE = ConnectorFSE;
}
