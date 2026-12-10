import type {
  BooleanSettingDefinition,
  ReVerbPluginAPI,
} from '@reverb/plugin-sdk';

export const VIEW_ID = 'spider-man';
export const SETTINGS_CATEGORY = 'Spider-Man';

export type AppearanceKey = 'glassUi' | 'pitchBlack' | 'webPattern';

export type Appearance = Record<AppearanceKey, boolean>;

export const APPEARANCE_DEFAULTS: Appearance = {
  glassUi: true,
  pitchBlack: true,
  webPattern: true,
};

export const APPEARANCE_KEYS = Object.keys(
  APPEARANCE_DEFAULTS,
) as AppearanceKey[];

export const APPEARANCE_SETTINGS: BooleanSettingDefinition[] = [
  {
    id: 'glassUi',
    title: 'Glass UI',
    description:
      'Translucent, blurred panels with a frosted comic-book finish.',
    category: SETTINGS_CATEGORY,
    kind: 'boolean',
    default: APPEARANCE_DEFAULTS.glassUi,
    widget: { type: 'toggle' },
  },
  {
    id: 'pitchBlack',
    title: 'Pitch black',
    description: 'Swap the red spotlight gradient for a pure black backdrop.',
    category: SETTINGS_CATEGORY,
    kind: 'boolean',
    default: APPEARANCE_DEFAULTS.pitchBlack,
    widget: { type: 'toggle' },
  },
  {
    id: 'webPattern',
    title: 'Web pattern',
    description: 'Draw subtle web lines over the dashboard corners.',
    category: SETTINGS_CATEGORY,
    kind: 'boolean',
    default: APPEARANCE_DEFAULTS.webPattern,
    widget: { type: 'toggle' },
  },
];

export const loadAppearance = async (
  api: ReVerbPluginAPI,
): Promise<Appearance> => {
  const pairs = await Promise.all(
    APPEARANCE_KEYS.map(async (key) => {
      const value = await api.Settings.get<boolean>(key);
      const resolved =
        typeof value === 'boolean' ? value : APPEARANCE_DEFAULTS[key];
      return [key, resolved] as const;
    }),
  );

  const appearance: Appearance = { ...APPEARANCE_DEFAULTS };
  for (const [key, value] of pairs) {
    appearance[key] = value;
  }
  return appearance;
};
