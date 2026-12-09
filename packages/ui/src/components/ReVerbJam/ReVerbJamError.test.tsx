import { render } from '@testing-library/react';

import { ReVerbJamError } from './ReVerbJamError';

const labels = {
  title: 'Could not connect',
  subtitle: 'Make sure ReVerb is running',
};

describe('ReVerbJamError', () => {
  it('(Snapshot) renders with labels', () => {
    const { container } = render(<ReVerbJamError labels={labels} />);
    expect(container).toMatchSnapshot();
  });
});
