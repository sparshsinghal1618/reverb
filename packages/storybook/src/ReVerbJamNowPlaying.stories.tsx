import type { Meta } from '@storybook/react-vite';
import { fn } from 'storybook/test';

import { ReVerbJam } from '@reverb/ui';

const meta = {
  title: 'Remote/ReVerbJam/NowPlaying',
  component: ReVerbJam.NowPlaying,
  tags: ['autodocs'],
} satisfies Meta<typeof ReVerbJam.NowPlaying>;

export default meta;

const cover = 'https://picsum.photos/208';

export const WithCoverArt = {
  render: () => (
    <div className="surface-background">
      <ReVerbJam.NowPlaying
        labels={{ lyrics: 'Show lyrics' }}
        title="First Test Track"
        artist="Test Artist"
        coverUrl={cover}
      />
    </div>
  ),
};

export const WithLyricsButton = {
  render: () => (
    <div className="surface-background">
      <ReVerbJam.NowPlaying
        labels={{ lyrics: 'Show lyrics' }}
        title="First Test Track"
        artist="Test Artist"
        coverUrl={cover}
        onLyricsClick={fn()}
      />
    </div>
  ),
};

export const Loading = {
  render: () => (
    <div className="surface-background">
      <ReVerbJam.NowPlaying
        labels={{ lyrics: 'Show lyrics' }}
        title="First Test Track"
        artist="Test Artist"
        coverUrl={cover}
        isLoading
      />
    </div>
  ),
};

export const NoCoverArt = {
  render: () => (
    <div className="surface-background">
      <ReVerbJam.NowPlaying
        title="No Cover Art"
        artist="Unknown Artist"
        labels={{ lyrics: 'Show lyrics' }}
      />
    </div>
  ),
};
