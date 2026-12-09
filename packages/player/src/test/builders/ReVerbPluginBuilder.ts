import type { ReVerbPlugin } from '@reverb/plugin-sdk';

export class ReVerbPluginBuilder {
  private plugin: ReVerbPlugin = {};

  withOnLoad(onLoad: ReVerbPlugin['onLoad']): ReVerbPluginBuilder {
    this.plugin.onLoad = onLoad;
    return this;
  }

  withOnEnable(onEnable: ReVerbPlugin['onEnable']): ReVerbPluginBuilder {
    this.plugin.onEnable = onEnable;
    return this;
  }

  withOnDisable(onDisable: ReVerbPlugin['onDisable']): ReVerbPluginBuilder {
    this.plugin.onDisable = onDisable;
    return this;
  }

  withOnUnload(onUnload: ReVerbPlugin['onUnload']): ReVerbPluginBuilder {
    this.plugin.onUnload = onUnload;
    return this;
  }

  build(): ReVerbPlugin {
    return { ...this.plugin };
  }
}
