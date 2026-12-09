import { render } from '@testing-library/react';

import { ReVerbJamSearchBar } from './ReVerbJamSearchBar';

const labels = {
  placeholder: 'Search for music',
};

describe('ReVerbJamSearchBar', () => {
  it('(Snapshot) renders empty', () => {
    const { container } = render(
      <ReVerbJamSearchBar value="" onChange={() => {}} labels={labels} />,
    );
    expect(container).toMatchSnapshot();
  });

  it('(Snapshot) renders with a value', () => {
    const { container } = render(
      <ReVerbJamSearchBar
        value="Test Artist"
        onChange={() => {}}
        labels={labels}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
