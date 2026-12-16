import { useEffect } from 'react';
import { BackHandler, Pressable, ScrollView, StyleSheet, Text, Vibration, View } from 'react-native';

import type { Answer } from '@/domain/types';
import { useMyCallout } from '@/state/demo';
import { usePreferences } from '@/state/preferences';

import { Icon } from './icon';

/** Celoobrazovková výzva: 1 = prijať, 3 = odmietnuť, rovnako ako v budúcom hovore. */
export function RingingOverlay({ onAnswered }: { onAnswered: () => void }) {
  const { incident, status, ringing, dispatch } = useMyCallout();
  const { t } = usePreferences();

  useEffect(() => {
    if (!ringing) return;
    Vibration.vibrate([0, 800, 600], true);
    // Tlačidlo Späť výzvu zámerne nezatvorí, treba odpovedať.
    const back = BackHandler.addEventListener('hardwareBackPress', () => true);
    return () => {
      Vibration.cancel();
      back.remove();
    };
  }, [ringing]);

  if (!incident || !ringing) return null;

  const answer = (value: Answer) => {
    dispatch({ type: 'answer', answer: value, now: Date.now() });
    onAnswered();
  };

  return (
    // Nie je to Modal: iOS nevie zobraziť dva naraz a otvorený panel by výzvu zablokoval.
    <View style={styles.page} accessibilityViewIsModal>
      <ScrollView contentContainerStyle={styles.info}>
        <View style={styles.ring}>
          <Icon name="phone" size={44} color="#b3180e" />
        </View>
        <Text accessibilityRole="header" accessibilityLiveRegion="assertive" style={styles.title}>
          {t(status === 'retrying' ? 'callAgainTitle' : 'callTitle')}
        </Text>
        <Text style={styles.text}>{incident.title}</Text>
        <Text style={styles.text}>{incident.place}</Text>
        <Text style={styles.small}>{t('demoNote')}</Text>
      </ScrollView>
      <View style={styles.keys}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t('accept')}
          style={[styles.key, styles.yes]}
          onPress={() => answer('accepted')}
        >
          <Text style={[styles.digit, styles.yesText]}>1</Text>
          <Text style={[styles.keyText, styles.yesText]}>{t('accept')}</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t('decline')}
          style={[styles.key, styles.no]}
          onPress={() => answer('declined')}
        >
          <Text style={[styles.digit, styles.noText]}>3</Text>
          <Text style={[styles.keyText, styles.noText]}>{t('decline')}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    ...StyleSheet.absoluteFill,
    zIndex: 10,
    backgroundColor: '#7d120b',
    padding: 20,
    paddingTop: 60,
    paddingBottom: 44,
    gap: 16,
  },
  info: { alignItems: 'center', justifyContent: 'center', flexGrow: 1, gap: 14 },
  ring: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { color: '#fff', fontSize: 32, fontWeight: '800', textAlign: 'center' },
  text: { color: '#fff', fontSize: 21, lineHeight: 28, textAlign: 'center' },
  small: { color: '#fff', fontSize: 15, textAlign: 'center' },
  keys: { flexDirection: 'row', gap: 14 },
  key: {
    flex: 1,
    minHeight: 130,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 8,
  },
  yes: { backgroundColor: '#30d158' },
  no: { backgroundColor: '#fff' },
  yesText: { color: '#04210d' },
  noText: { color: '#8a130b' },
  digit: { fontSize: 46, fontWeight: '800' },
  keyText: { fontSize: 20, fontWeight: '700', textAlign: 'center' },
});
