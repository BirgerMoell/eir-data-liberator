/**
 * Austria - ELGA Connector
 */

const ConnectorELGA = createConnectorClass(ELGAConfig);

if (typeof ConnectorRegistry !== 'undefined') {
  ConnectorRegistry.registerConnector(ConnectorELGA);
} else {
  window.addEventListener('DOMContentLoaded', () => {
    if (typeof ConnectorRegistry !== 'undefined') {
      ConnectorRegistry.registerConnector(ConnectorELGA);
    }
  });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = ConnectorELGA;
} else {
  window.ConnectorELGA = ConnectorELGA;
}
