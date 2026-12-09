import type { WindowComponent } from '@reverb/plugin-sdk';

import { compileModule } from './compileModule';

export const hydrateWindowComponent = async (source: string) => {
  const moduleExports = await compileModule<WindowComponent>(source);
  return moduleExports.default;
};
