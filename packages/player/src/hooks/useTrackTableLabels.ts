import { useTranslation } from '@reverb/i18n';
import { TrackTableLabels } from '@reverb/ui';

export const useTrackTableLabels = (): TrackTableLabels => {
  const { t } = useTranslation('trackTable');

  return {
    headers: {
      artist: t('headers.artist'),
      title: t('headers.title'),
      album: t('headers.album'),
      duration: t('headers.duration'),
    },
    favorite: t('favorite'),
    unfavorite: t('unfavorite'),
    playAll: t('playAll'),
    addAllToQueue: t('addAllToQueue'),
    addToQueue: t('addToQueue'),
    trackOptions: t('trackOptions'),
    remove: t('remove'),
    filterPlaceholder: t('filterPlaceholder'),
  };
};
