import { WifiOff } from 'lucide-react';
import { FC } from 'react';

import { cn } from '../../utils';
import { EmptyState } from '../EmptyState';

export type ReVerbJamErrorLabels = {
  title: string;
  subtitle: string;
};

type ReVerbJamErrorProps = {
  labels: ReVerbJamErrorLabels;
  className?: string;
};

export const ReVerbJamError: FC<ReVerbJamErrorProps> = ({
  labels,
  className,
}) => (
  <EmptyState
    icon={<WifiOff size={48} />}
    title={labels.title}
    description={labels.subtitle}
    className={cn('flex-1', className)}
    data-testid="jam-error"
  />
);
