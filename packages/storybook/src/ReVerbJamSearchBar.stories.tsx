import type { Meta } from '@storybook/react-vite';
import { useState } from 'react';

import {
  ConnectionStatusLabels,
  ReVerbJam,
  ReVerbJamSearchBarLabels,
} from '@reverb/ui';

const labels: ReVerbJamSearchBarLabels = {
  placeholder: 'Search for music',
};

const connectionStatusLabels: ConnectionStatusLabels = {
  connecting: 'Connecting',
  connected: 'Connected',
  reconnecting: 'Reconnecting',
  failed: 'Disconnected',
};

const meta = {
  title: 'Remote/ReVerbJam/SearchBar',
  component: ReVerbJam.SearchBar,
  tags: ['autodocs'],
} satisfies Meta<typeof ReVerbJam.SearchBar>;

export default meta;

export const InHeader = {
  render: () => {
    const [value, setValue] = useState('');

    return (
      <div className="surface-background">
        <ReVerbJam.Header
          connectionStatus="connected"
          connectionStatusLabels={connectionStatusLabels}
        >
          <ReVerbJam.SearchBar
            value={value}
            onChange={setValue}
            labels={labels}
          />
        </ReVerbJam.Header>
      </div>
    );
  },
};

export const InHeaderWithValue = {
  render: () => {
    const [value, setValue] = useState('King Gizzard');

    return (
      <div className="surface-background">
        <ReVerbJam.Header
          connectionStatus="connected"
          connectionStatusLabels={connectionStatusLabels}
        >
          <ReVerbJam.SearchBar
            value={value}
            onChange={setValue}
            labels={labels}
          />
        </ReVerbJam.Header>
      </div>
    );
  },
};
