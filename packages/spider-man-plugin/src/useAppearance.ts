import { useCallback, useEffect, useState } from 'react';

import type { ReVerbPluginAPI } from '@reverb/plugin-sdk';

import {
  APPEARANCE_DEFAULTS,
  APPEARANCE_KEYS,
  APPEARANCE_SETTINGS,
  type Appearance,
  type AppearanceKey,
  loadAppearance,
} from './settings';

export type AppearanceController = {
  values: Appearance;
  setValue: (key: AppearanceKey, value: boolean) => void;
  toggle: (key: AppearanceKey) => void;
};

export const useAppearance = (api: ReVerbPluginAPI): AppearanceController => {
  const [values, setValues] = useState<Appearance>(APPEARANCE_DEFAULTS);

  useEffect(() => {
    let cancelled = false;
    void api.Settings.register(APPEARANCE_SETTINGS);
    void loadAppearance(api).then((loaded) => {
      if (!cancelled) {
        setValues(loaded);
      }
    });

    const unsubscribers = APPEARANCE_KEYS.map((key) =>
      api.Settings.subscribe<boolean>(key, (value) => {
        if (cancelled || typeof value !== 'boolean') {
          return;
        }
        setValues((previous) => ({ ...previous, [key]: value }));
      }),
    );

    return () => {
      cancelled = true;
      unsubscribers.forEach((unsubscribe) => unsubscribe());
    };
  }, [api]);

  const setValue = useCallback(
    (key: AppearanceKey, value: boolean) => {
      setValues((previous) => ({ ...previous, [key]: value }));
      void api.Settings.set(key, value);
    },
    [api],
  );

  const toggle = useCallback(
    (key: AppearanceKey) => {
      setValues((previous) => {
        const nextValue = !previous[key];
        void api.Settings.set(key, nextValue);
        return { ...previous, [key]: nextValue };
      });
    },
    [api],
  );

  return { values, setValue, toggle };
};
