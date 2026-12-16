import { View } from 'react-native';

import { StarOfLife } from '@/components/icon';
import { Screen } from '@/components/screen';
import { Button, Txt } from '@/components/ui';
import { useDemo } from '@/state/demo';
import { usePreferences } from '@/state/preferences';

/** Skutočné prihlásenie príde v etape 2. Teraz si tester iba vyberie rolu. */
export default function SignInScreen() {
  const { t } = usePreferences();
  const { dispatch } = useDemo();
  return (
    <Screen title={t('signIn')}>
      <View style={{ alignItems: 'center', paddingVertical: 20 }}>
        <StarOfLife size={110} />
      </View>
      <Txt>{t('demoLogin')}</Txt>
      <Button
        tone="danger"
        label={t('asMedic')}
        onPress={() => dispatch({ type: 'setRole', role: 'medic' })}
      />
      <Button label={t('asLead')} onPress={() => dispatch({ type: 'setRole', role: 'lead' })} />
      <Txt variant="muted">{t('noSignup')}</Txt>
    </Screen>
  );
}
