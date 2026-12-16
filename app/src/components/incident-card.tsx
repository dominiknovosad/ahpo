import { useRouter } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';

import { useMyCallout } from '@/state/demo';
import { usePreferences } from '@/state/preferences';
import { fixed } from '@/theme/colors';

import { Card, Txt } from './ui';

/** Aktívna udalosť záchranára, alebo správa, že žiadna nie je. */
export function IncidentCard() {
  const { t } = usePreferences();
  const { incident, status } = useMyCallout();
  const router = useRouter();
  if (!incident || !status) {
    return (
      <Card>
        <Txt variant="title">{t('noIncident')}</Txt>
      </Card>
    );
  }
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.navigate('/zachranar/vyjazd')}
      style={styles.alert}
    >
      <Txt variant="strong" color={fixed.white}>
        {t('activeIncident')} · {t(status)}
      </Txt>
      <Txt variant="title" color={fixed.white}>
        {incident.title}
      </Txt>
      <Txt color={fixed.white}>{incident.place}</Txt>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  alert: { backgroundColor: fixed.red, borderRadius: 14, padding: 16, gap: 4 },
});
