import range from 'lodash-es/range';
import { FC } from 'react';

import { ReVerbJam } from '@reverb/ui';

export const SearchDrawerSkeleton: FC = () => (
  <ReVerbJam.SearchDrawer.Results>
    {range(6).map((index) => (
      <ReVerbJam.SearchResultTrack.Skeleton key={index} />
    ))}
  </ReVerbJam.SearchDrawer.Results>
);
