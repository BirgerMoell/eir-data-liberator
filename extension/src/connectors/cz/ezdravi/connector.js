/**
 * Czech Republic - eZdraví Connector
 */

const ConnectorEZdravi = createConnectorClass(EZdraviConfig);

if (typeof ConnectorRegistry !== 'undefined') {
  ConnectorRegistry.registerConnector(ConnectorEZdravi);
} else {
  window.addEventListener('DOMContentLoaded', () => {
    if (typeof ConnectorRegistry !== 'undefined') {
      ConnectorRegistry.registerConnector(ConnectorEZdravi);
    }
  });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = ConnectorEZdravi;
} else {
  window.ConnectorEZdravi = ConnectorEZdravi;
}
