/**
 * Belgium - MaSanté Connector
 */

const ConnectorMaSante = createConnectorClass(MaSanteConfig);

if (typeof ConnectorRegistry !== 'undefined') {
  ConnectorRegistry.registerConnector(ConnectorMaSante);
} else {
  window.addEventListener('DOMContentLoaded', () => {
    if (typeof ConnectorRegistry !== 'undefined') {
      ConnectorRegistry.registerConnector(ConnectorMaSante);
    }
  });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = ConnectorMaSante;
} else {
  window.ConnectorMaSante = ConnectorMaSante;
}
