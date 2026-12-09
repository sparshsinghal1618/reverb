import { FC } from 'react';

import type { SettingDefinition } from '@reverb/plugin-sdk';
import { SectionShell } from '@reverb/ui';

import { SettingFieldWithHost } from './SettingFieldWithHost';

type SettingsSectionProps = {
  title: string;
  settings: SettingDefinition[];
};

export const SettingsSection: FC<SettingsSectionProps> = ({
  title,
  settings,
}) => (
  <SectionShell title={title} className="mb-0">
    <div className="flex flex-col gap-6">
      {settings.map((definition) => (
        <SettingFieldWithHost key={definition.id} definition={definition} />
      ))}
    </div>
  </SectionShell>
);
