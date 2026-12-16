import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';

import { Screen } from '@/components/screen';
import { Button, Card, Choice, Sheet, Txt } from '@/components/ui';
import { defaultDraft } from '@/data/mock';
import { isCalled } from '@/domain/status';
import type { IncidentLevel } from '@/domain/types';
import { useDemo } from '@/state/demo';
import type { IncidentDraft } from '@/state/demo-reducer';
import { usePreferences } from '@/state/preferences';

const levels: readonly IncidentLevel[] = [1, 2, 3];

function Field({ label, ...input }: TextInputProps & { label: string }) {
  const { colors } = usePreferences();
  return (
    <View style={{ gap: 4 }}>
      <Txt variant="strong">{label}</Txt>
      <TextInput
        accessibilityLabel={label}
        style={[styles.input, { color: colors.text, backgroundColor: colors.card, borderColor: colors.line }]}
        {...input}
      />
    </View>
  );
}

export default function NewCalloutScreen() {
  const { t } = usePreferences();
  const { state, dispatch } = useDemo();
  const router = useRouter();
  const [draft, setDraft] = useState<IncidentDraft>({ ...defaultDraft, level: 2 });
  const [missing, setMissing] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const change = (part: Partial<IncidentDraft>) => {
    setMissing(false);
    setDraft((d) => ({ ...d, ...part }));
  };
  const count = state.members.filter((m) => isCalled(draft.level, m.onDuty)).length;

  if (state.incident) {
    return (
      <Screen title={t('newCallout')}>
        <Card>
          <Txt variant="title">{t('activeIncident')}</Txt>
          <Txt>{t('alreadyActive')}</Txt>
        </Card>
      </Screen>
    );
  }

  return (
    <Screen title={t('newCallout')}>
      <Field label={t('what')} value={draft.title} onChangeText={(title) => change({ title })} multiline />
      <Field label={t('where')} value={draft.place} onChangeText={(place) => change({ place })} multiline />
      <Field
        label={t('injured')}
        value={draft.peopleCount}
        onChangeText={(v) => change({ peopleCount: v.replace(/\D/g, '') })}
        keyboardType="number-pad"
        maxLength={5}
      />
      <Txt variant="heading">{t('level')}</Txt>
      <Choice
        options={levels.map((l) => ({
          value: l,
          label: `${l}. ${t(`level${l}`)}`,
          hint: t(`level${l}Hint`),
        }))}
        value={draft.level}
        onChange={(level) => change({ level })}
      />
      {missing && (
        <Txt variant="strong" accessibilityRole="alert">
          ⚠ {t('fillIn')}
        </Txt>
      )}
      <Button
        tone="danger"
        icon="bell"
        label={t('sendCallout', { n: count })}
        onPress={() => (draft.title.trim() && draft.place.trim() ? setConfirming(true) : setMissing(true))}
      />
      <Sheet visible={confirming} onClose={() => setConfirming(false)} title={t('sendConfirm', { n: count })}>
        <Txt variant="strong">{`${draft.level}. ${t(`level${draft.level}`)}`}</Txt>
        <Txt>
          {draft.title}, {draft.place}
        </Txt>
        <Button
          tone="danger"
          label={t('sendCallout', { n: count })}
          onPress={() => {
            setConfirming(false);
            dispatch({ type: 'declare', draft, now: Date.now() });
            router.navigate('/veduci');
          }}
        />
      </Sheet>
    </Screen>
  );
}

const styles = StyleSheet.create({
  input: {
    minHeight: 54,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 18,
  },
});
