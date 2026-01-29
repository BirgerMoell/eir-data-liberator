/**
 * Greece - IDIKA Connector
 */

const ConnectorIDIKA = createConnectorClass(IDIKAConfig);

if (typeof ConnectorRegistry !== 'undefined') {
  ConnectorRegistry.registerConnector(ConnectorIDIKA);
} else {
  window.addEventListener('DOMContentLoaded', () => {
    if (typeof ConnectorRegistry !== 'undefined') {
      ConnectorRegistry.registerConnector(ConnectorIDIKA);
    }
  });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = ConnectorIDIKA;
} else {
  window.ConnectorIDIKA = ConnectorIDIKA;
}
