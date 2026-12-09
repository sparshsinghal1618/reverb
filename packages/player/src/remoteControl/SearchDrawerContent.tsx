import { FC } from 'react';

import { useTranslation } from '@reverb/i18n';
import type { Track } from '@reverb/model';
import { ReVerbJam } from '@reverb/ui';

import { SearchDrawerSkeleton } from './SearchDrawerSkeleton';

type SearchDrawerContentProps = {
  isError: boolean;
  isSuccess: boolean;
  tracks: Track[];
  onAdd: (track: Track) => void;
};

export const SearchDrawerContent: FC<SearchDrawerContentProps> = ({
  isError,
  isSuccess,
  tracks,
  onAdd,
}) => {
  const { t } = useTranslation('remote');

  if (isError) {
    return (
      <ReVerbJam.SearchDrawer.Error
        labels={{
          title: t('search.errorTitle'),
          description: t('search.errorDescription'),
        }}
      />
    );
  }
  if (!isSuccess) {
    return <SearchDrawerSkeleton />;
  }
  if (tracks.length === 0) {
    return (
      <ReVerbJam.SearchDrawer.Empty
        labels={{
          title: t('search.emptyTitle'),
          description: t('search.emptyDescription'),
        }}
      />
    );
  }
  return (
    <ReVerbJam.SearchDrawer.Results>
      {tracks.map((track) => (
        <ReVerbJam.SearchResultTrack
          key={`${track.source.provider}:${track.source.id}`}
          track={track}
          onAdd={onAdd}
        />
      ))}
    </ReVerbJam.SearchDrawer.Results>
  );
};
