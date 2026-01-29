/**
 * Germany - ePA Connector
 */

const ConnectorEPA = createConnectorClass(EPAConfig);

if (typeof ConnectorRegistry !== 'undefined') {
  ConnectorRegistry.registerConnector(ConnectorEPA);
} else {
  window.addEventListener('DOMContentLoaded', () => {
    if (typeof ConnectorRegistry !== 'undefined') {
      ConnectorRegistry.registerConnector(ConnectorEPA);
    }
  });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = ConnectorEPA;
} else {
  window.ConnectorEPA = ConnectorEPA;
}
