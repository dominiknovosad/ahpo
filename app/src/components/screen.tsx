import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useDemo } from '@/state/demo';
import { usePreferences } from '@/state/preferences';

import { StarOfLife } from './icon';
import { Txt } from './ui';

/** Pás, ktorý na každej obrazovke pripomína, že ide o ukážku. */
function DemoBar() {
  const { t } = usePreferences();
  const { state, dispatch } = useDemo();
  const next = state.role === 'lead' ? 'medic' : 'lead';
  return (
    <View style={styles.demo}>
      <Text style={styles.demoText}>{t('demoNote')}</Text>
      {state.role && (
        <Pressable
          accessibilityRole="button"
          hitSlop={6}
          onPress={() => dispatch({ type: 'setRole', role: next })}
          style={styles.demoButton}
        >
          <Text style={styles.demoButtonText}>{t(next === 'lead' ? 'toLead' : 'toMedic')}</Text>
        </Pressable>
      )}
    </View>
  );
}

export function Screen(props: { title: string; header?: ReactNode; children: ReactNode }) {
  const { colors, t } = usePreferences();
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.fill, { backgroundColor: colors.bg }]}>
      <View style={{ paddingTop: insets.top, backgroundColor: '#f1dd38' }}>
        <DemoBar />
      </View>
      <View style={[styles.top, { backgroundColor: colors.bar, borderBottomColor: colors.line }]}>
        <View style={styles.row}>
          <StarOfLife size={36} />
          <View style={styles.fill}>
            <Txt variant="title">{props.title}</Txt>
            <Txt variant="muted" color={colors.accent}>
              UHPO · {t('ems')}
            </Txt>
          </View>
        </View>
        {props.header}
      </View>
      <KeyboardAvoidingView style={styles.fill} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.body} keyboardShouldPersistTaps="handled">
          {props.children}
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  demo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 4,
    minHeight: 44,
  },
  demoText: { flex: 1, color: '#171b1c', fontSize: 14, fontWeight: '600' },
  demoButton: {
    backgroundColor: '#171b1c',
    borderRadius: 9,
    paddingHorizontal: 12,
    minHeight: 36,
    justifyContent: 'center',
  },
  demoButtonText: { color: '#ffffff', fontSize: 14, fontWeight: '700' },
  top: { paddingHorizontal: 16, paddingTop: 10, borderBottomWidth: 1 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingBottom: 10 },
  body: { padding: 16, gap: 12, paddingBottom: 32 },
});
