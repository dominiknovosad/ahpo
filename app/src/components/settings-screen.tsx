import { languages } from '@/i18n';
import { useDemo, useMyCallout } from '@/state/demo';
import { navigationApps, usePreferences } from '@/state/preferences';
import type { ThemeName } from '@/theme/colors';

import { DutySwitch } from './duty-switch';
import { Screen } from './screen';
import { Button, Card, Choice, Txt } from './ui';

const themeNames: readonly ThemeName[] = ['dark', 'light', 'contrast'];

export function SettingsScreen() {
  const { t, preferences, update } = usePreferences();
  const { state, dispatch } = useDemo();
  const { me } = useMyCallout();
  return (
    <Screen title={t('settings')}>
      {state.role === 'medic' && (
        <>
          <Card>
            <Txt variant="title">{me.name}</Txt>
            <Txt>{t(me.isDriver ? 'driver' : 'paramedic')}</Txt>
            <Txt variant="muted">{me.phone}</Txt>
          </Card>
          <DutySwitch />
        </>
      )}
      <Txt variant="heading">{t('language')}</Txt>
      <Choice
        options={languages.map((l) => ({ value: l.code, label: l.name }))}
        value={preferences.language}
        onChange={(language) => update({ language })}
      />
      <Txt variant="heading">{t('navigationApp')}</Txt>
      <Choice
        options={navigationApps.map((n) => ({ value: n, label: n }))}
        value={preferences.navigationApp}
        onChange={(navigationApp) => update({ navigationApp })}
      />
      <Txt variant="heading">{t('theme')}</Txt>
      <Choice
        options={themeNames.map((n) => ({ value: n, label: t(n) }))}
        value={preferences.theme}
        onChange={(theme) => update({ theme })}
      />
      <Button label={t('signOut')} onPress={() => dispatch({ type: 'setRole', role: null })} />
    </Screen>
  );
}
