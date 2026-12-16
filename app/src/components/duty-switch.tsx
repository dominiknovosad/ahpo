import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useMyCallout } from '@/state/demo';
import { usePreferences } from '@/state/preferences';
import { fixed } from '@/theme/colors';

export function DutySwitch() {
  const { me, dispatch } = useMyCallout();
  const { t } = usePreferences();
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityState={{ checked: me.onDuty }}
      aria-checked={me.onDuty}
      accessibilityLabel={t('onDuty')}
      onPress={() => dispatch({ type: 'toggleDuty' })}
      style={[styles.track, me.onDuty ? styles.on : styles.off]}
    >
      <View style={styles.knob} />
      <Text style={styles.text}>{me.onDuty ? `${t('onDuty')}: ONLINE` : `${t('offDuty')}: OFFLINE`}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  track: { minHeight: 68, borderRadius: 34, padding: 8, alignItems: 'center', gap: 10 },
  on: { flexDirection: 'row-reverse', backgroundColor: fixed.green },
  off: { flexDirection: 'row', backgroundColor: '#8f1d16' },
  knob: { width: 52, height: 52, borderRadius: 26, backgroundColor: '#fff' },
  text: { flex: 1, color: '#fff', fontSize: 18, fontWeight: '700', textAlign: 'center' },
});
