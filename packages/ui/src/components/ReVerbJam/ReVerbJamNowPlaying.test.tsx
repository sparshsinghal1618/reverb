import { render, screen } from '@testing-library/react';

import { ReVerbJamNowPlaying } from './ReVerbJamNowPlaying';

const labels = { lyrics: 'Show lyrics' };

describe('ReVerbJamNowPlaying', () => {
  it('(Snapshot) renders with cover art', () => {
    const { container } = render(
      <ReVerbJamNowPlaying
        labels={labels}
        title="Placeholder Song"
        artist="Test Artist"
        coverUrl="https://example.com/cover.jpg"
      />,
    );
    expect(container).toMatchSnapshot();
  });

  it('(Snapshot) renders with a lyrics button', () => {
    const { container } = render(
      <ReVerbJamNowPlaying
        labels={labels}
        title="Placeholder Song"
        artist="Test Artist"
        onLyricsClick={vi.fn()}
      />,
    );
    expect(container).toMatchSnapshot();
  });

  it('omits the artist when none is given', () => {
    render(<ReVerbJamNowPlaying labels={labels} title="Placeholder Song" />);

    expect(screen.queryByTestId('now-playing-artist')).not.toBeInTheDocument();
  });

  it('shows a placeholder when there is no cover art', () => {
    render(<ReVerbJamNowPlaying labels={labels} title="Placeholder Song" />);

    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });
});
