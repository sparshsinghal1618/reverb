import type { Meta } from '@storybook/react-vite';

import { ConnectionStatusLabels, ReVerbJam } from '@reverb/ui';

const connectionStatusLabels: ConnectionStatusLabels = {
  connecting: 'Connecting',
  connected: 'Connected',
  reconnecting: 'Reconnecting',
  failed: 'Disconnected',
};

const meta = {
  title: 'Remote/ReVerbJam/Header',
  component: ReVerbJam.Header,
  tags: ['autodocs'],
} satisfies Meta<typeof ReVerbJam.Header>;

export default meta;

export const Connecting = {
  render: () => (
    <div className="surface-background">
      <ReVerbJam.Header
        connectionStatus="connecting"
        connectionStatusLabels={connectionStatusLabels}
      />
    </div>
  ),
};

export const Connected = {
  render: () => (
    <div className="surface-background">
      <ReVerbJam.Header
        connectionStatus="connected"
        connectionStatusLabels={connectionStatusLabels}
      />
    </div>
  ),
};

export const Reconnecting = {
  render: () => (
    <div className="surface-background">
      <ReVerbJam.Header
        connectionStatus="reconnecting"
        connectionStatusLabels={connectionStatusLabels}
      />
    </div>
  ),
};

export const Failed = {
  render: () => (
    <div className="surface-background">
      <ReVerbJam.Header
        connectionStatus="failed"
        connectionStatusLabels={connectionStatusLabels}
      />
    </div>
  ),
};
