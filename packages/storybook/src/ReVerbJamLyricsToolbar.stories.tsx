import type { Meta } from '@storybook/react-vite';
import { useState } from 'react';

import { LyricsSource, ReVerbJam } from '@reverb/ui';

import { formatOffset, OFFSET_STEP_MS } from './fixtures/jamLyrics';

const meta = {
  title: 'Remote/ReVerbJam/LyricsToolbar',
  component: ReVerbJam.LyricsToolbar,
  tags: ['autodocs'],
} satisfies Meta<typeof ReVerbJam.LyricsToolbar>;

export default meta;

const SOURCES: LyricsSource[] = [
  { id: 'synced', name: 'Synced Lyrics', type: 'lineSynced' },
  { id: 'words', name: 'Word Lyrics', type: 'wordSynced' },
  { id: 'plain', name: 'Plain Lyrics', type: 'plain' },
];

export const Default = {
  render: () => {
    const [selectedSourceId, setSelectedSourceId] = useState('synced');
    const [offsetMs, setOffsetMs] = useState(0);

    return (
      <div className="surface-background w-96">
        <ReVerbJam.LyricsToolbar
          sources={SOURCES}
          selectedSourceId={selectedSourceId}
          onSelectSource={setSelectedSourceId}
          offsetValue={formatOffset(offsetMs)}
          onShowEarlier={() => setOffsetMs(offsetMs - OFFSET_STEP_MS)}
          onShowLater={() => setOffsetMs(offsetMs + OFFSET_STEP_MS)}
          labels={{
            types: {
              wordSynced: 'Word synced',
              lineSynced: 'Line synced',
              plain: 'Plain',
            },
            showEarlier: 'Show lyrics earlier',
            showLater: 'Show lyrics later',
          }}
        />
      </div>
    );
  },
};
