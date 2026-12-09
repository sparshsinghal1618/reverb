import { render } from '@testing-library/react';

import { ReVerbJam } from '.';

describe('ReVerbJam.SearchResultTrack.Skeleton', () => {
  it('(Snapshot) renders correctly', () => {
    const { container } = render(<ReVerbJam.SearchResultTrack.Skeleton />);
    expect(container).toMatchSnapshot();
  });
});
