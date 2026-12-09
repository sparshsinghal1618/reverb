import { SaveIcon } from 'lucide-react';
import type { FC } from 'react';

import { useTranslation } from '@reverb/i18n';
import type { Track } from '@reverb/model';
import { Popover } from '@reverb/ui';

import { PlaylistActions } from '../Playlists/components/PlaylistActions';

type PlaylistImportActionsProps = {
  tracks: Track[];
  onSaveLocally: () => void;
};

export const PlaylistImportActions: FC<PlaylistImportActionsProps> = ({
  tracks,
  onSaveLocally,
}) => {
  const { t } = useTranslation('playlists');

  return (
    <PlaylistActions
      tracks={tracks}
      menuItems={
        <Popover.Item
          icon={<SaveIcon size={16} />}
          onClick={onSaveLocally}
          data-testid="save-locally-action"
        >
          {t('saveLocally')}
        </Popover.Item>
      }
    />
  );
};
