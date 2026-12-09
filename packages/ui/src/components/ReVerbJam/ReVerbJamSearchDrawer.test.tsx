import { render } from '@testing-library/react';

import { ReVerbJamSearchDrawer } from './ReVerbJamSearchDrawer';
import { ReVerbJamSearchDrawerEmpty } from './ReVerbJamSearchDrawerEmpty';
import { ReVerbJamSearchDrawerError } from './ReVerbJamSearchDrawerError';
import { ReVerbJamSearchDrawerResults } from './ReVerbJamSearchDrawerResults';

describe('ReVerbJamSearchDrawer', () => {
  it('(Snapshot) renders nothing when closed', () => {
    const { container } = render(
      <ReVerbJamSearchDrawer open={false}>
        <div>Hidden content</div>
      </ReVerbJamSearchDrawer>,
    );
    expect(container).toMatchSnapshot();
  });

  it('(Snapshot) renders the sheet and backdrop with results', () => {
    const { container } = render(
      <ReVerbJamSearchDrawer open>
        <ReVerbJamSearchDrawerResults>
          <div>First result</div>
          <div>Second result</div>
        </ReVerbJamSearchDrawerResults>
      </ReVerbJamSearchDrawer>,
    );
    expect(container).toMatchSnapshot();
  });

  it('(Snapshot) renders the empty state', () => {
    const { container } = render(
      <ReVerbJamSearchDrawer open>
        <ReVerbJamSearchDrawerEmpty
          labels={{
            title: 'No results',
            description: 'Try a different search',
          }}
        />
      </ReVerbJamSearchDrawer>,
    );
    expect(container).toMatchSnapshot();
  });

  it('(Snapshot) renders the error state', () => {
    const { container } = render(
      <ReVerbJamSearchDrawer open>
        <ReVerbJamSearchDrawerError
          labels={{
            title: 'Search failed',
            description: 'Check the player and try again',
          }}
        />
      </ReVerbJamSearchDrawer>,
    );
    expect(container).toMatchSnapshot();
  });
});
