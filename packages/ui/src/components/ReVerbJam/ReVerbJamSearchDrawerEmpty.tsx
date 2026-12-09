import { SearchX } from 'lucide-react';
import { FC } from 'react';

import { EmptyState } from '../EmptyState';

export type ReVerbJamSearchDrawerEmptyLabels = {
  title: string;
  description?: string;
};

export type ReVerbJamSearchDrawerEmptyProps = {
  labels: ReVerbJamSearchDrawerEmptyLabels;
};

export const ReVerbJamSearchDrawerEmpty: FC<
  ReVerbJamSearchDrawerEmptyProps
> = ({ labels }) => (
  <EmptyState
    icon={<SearchX size={48} />}
    title={labels.title}
    description={labels.description}
    className="flex-1"
    data-testid="jam-search-empty"
  />
);
