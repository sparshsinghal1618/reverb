import { openUrl } from '@tauri-apps/plugin-opener';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { SocialLinks } from './SocialLinks';

vi.mock('@tauri-apps/plugin-opener', () => ({
  openUrl: vi.fn(),
}));

describe('SocialLinks', () => {
  beforeEach(() => {
    vi.mocked(openUrl).mockClear();
  });

  it('(Snapshot) renders the source code link', () => {
    const { asFragment } = render(<SocialLinks />);
    expect(asFragment()).toMatchSnapshot();
  });

  it('opens the source code URL when the button is clicked', async () => {
    render(<SocialLinks />);

    await userEvent.click(screen.getByRole('button', { name: 'Source code' }));

    expect(openUrl).toHaveBeenCalledWith('https://github.com/nukeop/nuclear');
  });
});
