import type { ReVerbPlugin, ReVerbPluginAPI } from '@reverb/plugin-sdk';

import { APPEARANCE_SETTINGS, VIEW_ID } from './settings';
import { SpiderManView } from './SpiderManView';

const registerSettings = (api: ReVerbPluginAPI) => {
  void api.Settings.register(APPEARANCE_SETTINGS);
};

const plugin: ReVerbPlugin = {
  onLoad(api) {
    registerSettings(api);
  },
  onEnable(api) {
    registerSettings(api);
    api.Views.register({
      id: VIEW_ID,
      title: 'Spider-Man',
      icon: 'Bug',
      routes: [{ path: '/', component: SpiderManView }],
    });
  },
  onDisable(api) {
    api.Views.unregister(VIEW_ID);
  },
  onUnload() {},
};

export default plugin;
