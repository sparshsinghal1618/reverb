export const DEFAULT_THEME_ID = 'reverb:default';

export const BUILTIN_BASIC_THEME_IDS = [
  DEFAULT_THEME_ID,
  'reverb:aurora',
  'reverb:ember',
  'reverb:lagoon',
  'reverb:arctic-moss',
] as const;

export type BuiltinBasicThemeId = (typeof BUILTIN_BASIC_THEME_IDS)[number];
