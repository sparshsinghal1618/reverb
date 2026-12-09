import { Music } from 'lucide-react';
import { FC } from 'react';

import { cn } from '../../utils';

export type ReVerbJamEmptyQueueLabels = {
  title?: string;
  subtitle?: string;
};

type ReVerbJamEmptyQueueProps = {
  labels: ReVerbJamEmptyQueueLabels;
  className?: string;
};

export const ReVerbJamEmptyQueue: FC<ReVerbJamEmptyQueueProps> = ({
  labels,
  className,
}) => (
  <div
    className={cn(
      'flex flex-col items-center justify-center gap-3 p-6 text-center',
      className,
    )}
    data-testid="jam-queue-empty"
  >
    <Music size={48} className="text-foreground opacity-50" />
    {labels.title && (
      <div className="text-foreground text-base font-bold">{labels.title}</div>
    )}
    {labels.subtitle && (
      <div className="text-foreground/60 text-sm">{labels.subtitle}</div>
    )}
  </div>
);
