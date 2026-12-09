import type { ReVerbPluginAPI } from './api';

export type PluginIcon = { type: 'link'; link: string };

export type PluginManifest = {
  name: string;
  version: string;
  description: string;
  author: string;
  main?: string;
  reverb?: {
    displayName?: string;
    // TODO: Remove category after registry migration to categories
    category?: string;
    categories?: string[];
    icon?: PluginIcon;
    permissions?: string[];
  };
};

export type ReVerbPlugin = {
  onLoad?(api: ReVerbPluginAPI): void | Promise<void>;
  onUnload?(api: ReVerbPluginAPI): void | Promise<void>;
  onEnable?(api: ReVerbPluginAPI): void | Promise<void>;
  onDisable?(api: ReVerbPluginAPI): void | Promise<void>;
};

export type PluginMetadata = {
  id: string;
  name: string;
  displayName: string;
  version: string;
  description: string;
  author: string;
  // TODO: Remove category after registry migration to categories
  category?: string;
  categories: string[];
  icon?: PluginIcon;
  permissions: string[];
};

export type LoadedPlugin = {
  metadata: PluginMetadata;
  instance: ReVerbPlugin;
  path: string;
};
