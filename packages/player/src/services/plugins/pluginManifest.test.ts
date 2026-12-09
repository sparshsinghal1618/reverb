import { safeParsePluginManifest } from './pluginManifest';

const baseManifest = {
  name: 'nuclear-plugin-youtube',
  version: '0.1.3',
  description: 'YouTube streaming provider',
  author: 'nukeop',
  main: 'src/index.ts',
};

describe('safeParsePluginManifest', () => {
  it('reads metadata from the legacy nuclear block', () => {
    const result = safeParsePluginManifest({
      ...baseManifest,
      nuclear: {
        displayName: 'YouTube',
        category: 'streaming',
        permissions: [],
      },
    });

    expect(result.success).toBe(true);
    if (!result.success) {
      return;
    }

    expect(result.data.reverb).toEqual({
      displayName: 'YouTube',
      category: 'streaming',
      categories: ['streaming'],
      icon: undefined,
      permissions: [],
    });
  });

  it('prefers the reverb block over the legacy nuclear block', () => {
    const result = safeParsePluginManifest({
      ...baseManifest,
      nuclear: { displayName: 'Legacy name' },
      reverb: { displayName: 'ReVerb name' },
    });

    expect(result.success).toBe(true);
    if (!result.success) {
      return;
    }

    expect(result.data.reverb?.displayName).toBe('ReVerb name');
  });
});
