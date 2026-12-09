import { render } from '@testing-library/react';

import { ReVerbJamLyricsTopBar } from './ReVerbJamLyricsTopBar';

const labels = { back: 'Back' };

describe('ReVerbJamLyricsTopBar', () => {
  it('(Snapshot) renders the back button, title, and artist', () => {
    const { container } = render(
      <ReVerbJamLyricsTopBar
        title="Placeholder Song"
        artist="Test Artist"
        onBack={vi.fn()}
        labels={labels}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
