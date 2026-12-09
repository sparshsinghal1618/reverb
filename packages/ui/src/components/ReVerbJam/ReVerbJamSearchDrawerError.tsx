import { TriangleAlert } from 'lucide-react';
import { FC } from 'react';

import { EmptyState } from '../EmptyState';

export type ReVerbJamSearchDrawerErrorLabels = {
  title: string;
  description?: string;
};

export type ReVerbJamSearchDrawerErrorProps = {
  labels: ReVerbJamSearchDrawerErrorLabels;
};

export const ReVerbJamSearchDrawerError: FC<
  ReVerbJamSearchDrawerErrorProps
> = ({ labels }) => (
  <EmptyState
    icon={<TriangleAlert size={48} />}
    title={labels.title}
    description={labels.description}
    className="flex-1"
    data-testid="jam-search-error"
  />
);
