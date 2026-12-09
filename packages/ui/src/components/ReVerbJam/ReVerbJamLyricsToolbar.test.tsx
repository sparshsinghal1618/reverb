import { render } from '@testing-library/react';

import {
  ReVerbJamLyricsToolbar,
  ReVerbJamLyricsToolbarProps,
} from './ReVerbJamLyricsToolbar';

const baseProps: ReVerbJamLyricsToolbarProps = {
  sources: [
    { id: 'synced', name: 'Synced Lyrics', type: 'lineSynced' },
    { id: 'plain', name: 'Plain Lyrics', type: 'plain' },
  ],
  selectedSourceId: 'synced',
  onSelectSource: vi.fn(),
  offsetValue: '+0.3 s',
  onShowEarlier: vi.fn(),
  onShowLater: vi.fn(),
  labels: {
    types: {
      wordSynced: 'Word synced',
      lineSynced: 'Line synced',
      plain: 'Plain',
    },
    showEarlier: 'Show lyrics earlier',
    showLater: 'Show lyrics later',
  },
};

describe('ReVerbJamLyricsToolbar', () => {
  it('(Snapshot) renders with a synced source selected', () => {
    const { container } = render(<ReVerbJamLyricsToolbar {...baseProps} />);
    expect(container).toMatchSnapshot();
  });

  it('(Snapshot) renders with a plain source selected', () => {
    const { container } = render(
      <ReVerbJamLyricsToolbar {...baseProps} selectedSourceId="plain" />,
    );
    expect(container).toMatchSnapshot();
  });
});
