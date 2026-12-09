import { openUrl } from '@tauri-apps/plugin-opener';
import { FC } from 'react';
import { SiGithub } from 'react-icons/si';

import { Button, Tooltip } from '@reverb/ui';

const SOURCE_URL = 'https://github.com/nukeop/nuclear';

export const SocialLinks: FC = () => (
  <div className="flex items-center gap-1">
    <Tooltip content="Source code (AGPL-3.0)" side="top">
      <Button
        variant="text"
        size="icon-sm"
        onClick={() => openUrl(SOURCE_URL)}
        aria-label="Source code"
      >
        <SiGithub size={16} />
      </Button>
    </Tooltip>
  </div>
);
