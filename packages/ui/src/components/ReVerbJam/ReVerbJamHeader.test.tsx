import { render, screen } from '@testing-library/react';

import { ReVerbJamHeader } from './ReVerbJamHeader';

const labels = {
  connecting: 'Connecting',
  connected: 'Connected',
  reconnecting: 'Reconnecting',
  failed: 'Disconnected',
};

describe('ReVerbJamHeader', () => {
  it('(Snapshot) renders the connected header', () => {
    const { container } = render(
      <ReVerbJamHeader
        connectionStatus="connected"
        connectionStatusLabels={labels}
      />,
    );
    expect(container).toMatchSnapshot();
  });

  it('shows the label for the current connection status', () => {
    render(
      <ReVerbJamHeader
        connectionStatus="reconnecting"
        connectionStatusLabels={labels}
      />,
    );

    expect(screen.getByTestId('connection-status-badge')).toHaveTextContent(
      'Reconnecting',
    );
  });

  it('shows the failed label when disconnected', () => {
    render(
      <ReVerbJamHeader
        connectionStatus="failed"
        connectionStatusLabels={labels}
      />,
    );

    expect(screen.getByTestId('connection-status-badge')).toHaveTextContent(
      'Disconnected',
    );
  });
});
