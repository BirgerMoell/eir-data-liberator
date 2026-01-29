/**
 * Netherlands - MijnGezondheid.net Connector
 */

const ConnectorMijnGezondheid = createConnectorClass(MijnGezondheidConfig);

if (typeof ConnectorRegistry !== 'undefined') {
  ConnectorRegistry.registerConnector(ConnectorMijnGezondheid);
} else {
  window.addEventListener('DOMContentLoaded', () => {
    if (typeof ConnectorRegistry !== 'undefined') {
      ConnectorRegistry.registerConnector(ConnectorMijnGezondheid);
    }
  });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = ConnectorMijnGezondheid;
} else {
  window.ConnectorMijnGezondheid = ConnectorMijnGezondheid;
}
