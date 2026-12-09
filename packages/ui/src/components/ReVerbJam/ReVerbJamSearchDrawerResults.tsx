import { FC, ReactNode } from 'react';

import { ScrollableArea } from '../ScrollableArea';

export type ReVerbJamSearchDrawerResultsProps = {
  children: ReactNode;
};

export const ReVerbJamSearchDrawerResults: FC<
  ReVerbJamSearchDrawerResultsProps
> = ({ children }) => (
  <div className="relative min-h-0" data-testid="jam-search-results">
    <ScrollableArea viewportClassName="max-h-[60dvh]">
      {children}
    </ScrollableArea>
  </div>
);
