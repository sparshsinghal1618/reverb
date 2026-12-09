import { ChartColumn } from 'lucide-react';
import { FC } from 'react';

import { useTranslation } from '@reverb/i18n';
import { EmptyState } from '@reverb/ui';

export const HistoryStatsEmptyState: FC = () => {
  const { t } = useTranslation('history');

  return (
    <EmptyState
      data-testid="history-stats-empty"
      icon={<ChartColumn size={48} />}
      title={t('stats.empty')}
      description={t('stats.emptyDescription')}
      className="flex-1"
    />
  );
};
