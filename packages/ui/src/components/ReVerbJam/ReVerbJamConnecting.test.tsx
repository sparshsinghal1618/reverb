import { render } from '@testing-library/react';

import { ReVerbJamConnecting } from './ReVerbJamConnecting';

const labels = {
  title: 'Connecting to ReVerb...',
  subtitle: 'Make sure ReVerb is running',
};

describe('ReVerbJamConnecting', () => {
  it('(Snapshot) renders with labels', () => {
    const { container } = render(<ReVerbJamConnecting labels={labels} />);
    expect(container).toMatchSnapshot();
  });
});
