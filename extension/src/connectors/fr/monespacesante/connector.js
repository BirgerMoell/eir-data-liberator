/**
 * France - Mon Espace Santé Connector
 */

const ConnectorMonEspaceSante = createConnectorClass(MonEspaceSanteConfig);

if (typeof ConnectorRegistry !== 'undefined') {
  ConnectorRegistry.registerConnector(ConnectorMonEspaceSante);
} else {
  window.addEventListener('DOMContentLoaded', () => {
    if (typeof ConnectorRegistry !== 'undefined') {
      ConnectorRegistry.registerConnector(ConnectorMonEspaceSante);
    }
  });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = ConnectorMonEspaceSante;
} else {
  window.ConnectorMonEspaceSante = ConnectorMonEspaceSante;
}
