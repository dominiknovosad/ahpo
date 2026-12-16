import { translations } from './translations';

export { translations };
export type TranslationKey = keyof typeof translations;

export const languages = [
  { code: 'sk', name: 'Slovenčina' },
  { code: 'en', name: 'English' },
  { code: 'cs', name: 'Čeština' },
  { code: 'pl', name: 'Polski' },
  { code: 'hu', name: 'Magyar' },
  { code: 'uk', name: 'Українська' },
] as const;
export type Language = (typeof languages)[number]['code'];

export function translate(
  language: Language,
  key: TranslationKey,
  values: Record<string, string | number> = {},
): string {
  const text: string = translations[key][languages.findIndex((l) => l.code === language)];
  return text.replace(/\{(\w+)\}/g, (match, name: string) => String(values[name] ?? match));
}
