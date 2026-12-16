import { languages, translate, translations, type TranslationKey } from '..';

it('každý text má neprázdny preklad vo všetkých jazykoch', () => {
  for (const key of Object.keys(translations) as TranslationKey[]) {
    expect(translations[key]).toHaveLength(languages.length);
    for (const l of languages) expect(translate(l.code, key).trim()).not.toBe('');
  }
});

it('premenné {x} sú rovnaké vo všetkých jazykoch', () => {
  const vars = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort().join();
  for (const row of Object.values(translations)) {
    for (const text of row) expect(vars(text)).toBe(vars(row[0]));
  }
});

it('doplní premenné', () => {
  expect(translate('sk', 'answeredOf', { n: 3, total: 10 })).toBe('Odpovedalo 3 z 10 oslovených');
});
