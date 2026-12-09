import type { ReVerbPlugin } from '@reverb/plugin-sdk';

import { createPluginAPI } from '../../services/plugins/createPluginAPI';
import { upsertRegistryEntry } from '../../services/plugins/pluginRegistry';
import { usePluginStore } from '../../stores/pluginStore';
import { ReVerbPluginBuilder } from '../builders/ReVerbPluginBuilder';
import { PluginStateBuilder } from '../builders/PluginStateBuilder';

type SeedParams = {
  id: string;
  version?: string;
  enabled?: boolean;
  installedAt?: string;
  lastUpdatedAt?: string;
  path?: string;
  installationMethod?: 'dev' | 'store';
  originalPath?: string;
  warnings?: string[];
};

type SeedPluginParams = Pick<
  SeedParams,
  'id' | 'version' | 'enabled' | 'installationMethod'
> & {
  displayName?: string;
  instance?: ReVerbPlugin;
};

const managedPathFor = (id: string, version: string) =>
  `/home/user/.local/share/com.reverb.player/plugins/${id}/${version}`;

export const seedPlugin = async ({
  id,
  version = '1.0.0',
  enabled = false,
  installationMethod = 'store',
  displayName = id,
  instance = new ReVerbPluginBuilder().build(),
}: SeedPluginParams) => {
  usePluginStore.setState((state) => ({
    plugins: {
      ...state.plugins,
      [id]: new PluginStateBuilder()
        .withId(id)
        .withDisplayName(displayName)
        .withVersion(version)
        .withPath(managedPathFor(id, version))
        .withEnabled(enabled)
        .withInstallationMethod(installationMethod)
        .withInstance(instance)
        .withApi(createPluginAPI(id, displayName))
        .build(),
    },
  }));
  await seedRegistryEntry({ id, version, enabled, installationMethod });
};

export const seedRegistryEntry = async ({
  id,
  version = '1.0.0',
  enabled = false,
  installedAt = '2025-01-01T00:00:00.000Z',
  lastUpdatedAt = installedAt,
  path,
  installationMethod = 'store',
  originalPath,
  warnings = [],
}: SeedParams) => {
  await upsertRegistryEntry({
    id,
    version,
    path: path ?? managedPathFor(id, version),
    installationMethod,
    originalPath,
    enabled,
    installedAt,
    lastUpdatedAt,
    warnings,
  });
};
