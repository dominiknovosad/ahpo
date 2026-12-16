import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, use, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';

import { languages, translate, type Language, type TranslationKey } from '@/i18n';
import { themes, type Colors, type ThemeName } from '@/theme/colors';

export const navigationApps = ['Google Maps', 'Waze', 'Apple Maps'] as const;
export type NavigationApp = (typeof navigationApps)[number];

export interface Preferences {
  language: Language;
  theme: ThemeName;
  navigationApp: NavigationApp;
}

const defaults: Preferences = { language: 'sk', theme: 'dark', navigationApp: 'Google Maps' };
const STORAGE_KEY = 'uhpo.preferences';

/** Uložené hodnoty overí, aby staršia alebo poškodená verzia nezhodila aplikáciu. */
export function parsePreferences(raw: string | null): Preferences {
  if (!raw) return defaults;
  try {
    const saved = JSON.parse(raw) as Partial<Preferences> | null;
    return {
      language: languages.find((l) => l.code === saved?.language)?.code ?? defaults.language,
      theme: saved?.theme && Object.hasOwn(themes, saved.theme) ? saved.theme : defaults.theme,
      navigationApp: navigationApps.find((n) => n === saved?.navigationApp) ?? defaults.navigationApp,
    };
  } catch {
    return defaults;
  }
}

interface PreferencesContext {
  preferences: Preferences;
  colors: Colors;
  t: (key: TranslationKey, values?: Record<string, string | number>) => string;
  update: (change: Partial<Preferences>) => void;
}

const Context = createContext<PreferencesContext | null>(null);

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState<Preferences | null>(null);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => setPreferences(parsePreferences(raw)))
      .catch((error: unknown) => {
        console.warn('Nastavenia sa nepodarilo načítať', error);
        setPreferences(defaults);
      });
  }, []);

  const update = useCallback((change: Partial<Preferences>) => {
    setPreferences((current) => ({ ...(current ?? defaults), ...change }));
  }, []);

  useEffect(() => {
    if (!preferences) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(preferences)).catch((error: unknown) =>
      console.warn('Nastavenia sa nepodarilo uložiť', error),
    );
  }, [preferences]);

  const value = useMemo<PreferencesContext | null>(
    () =>
      preferences && {
        preferences,
        colors: themes[preferences.theme],
        t: (key, values) => translate(preferences.language, key, values),
        update,
      },
    [preferences, update],
  );

  return value && <Context value={value}>{children}</Context>;
}

export function usePreferences(): PreferencesContext {
  const value = use(Context);
  if (!value) throw new Error('usePreferences musí byť vnútri PreferencesProvider');
  return value;
}
