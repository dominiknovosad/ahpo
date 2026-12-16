import { useState } from 'react';
import { Linking, View } from 'react-native';

import { IncidentCard } from '@/components/incident-card';
import { MemberList } from '@/components/rows';
import { Screen } from '@/components/screen';
import { Button, Card, Segments, Sheet, Txt } from '@/components/ui';
import { navigationUrl } from '@/domain/navigation-url';
import { allowedAnswers } from '@/domain/status';
import type { Answer, MemberStatus } from '@/domain/types';
import type { TranslationKey } from '@/i18n';
import { formatDateTime } from '@/i18n/format';
import { statusOf, useMyCallout } from '@/state/demo';
import { usePreferences } from '@/state/preferences';

type Tab = 'general' | 'map' | 'members';
const tabs: readonly Tab[] = ['general', 'map', 'members'];
const order: readonly MemberStatus[] = [
  'accepted',
  'ringing',
  'retrying',
  'declined',
  'noResponse',
  'withdrawn',
  'offDuty',
];
const myStatusText: Record<Exclude<MemberStatus, 'offDuty'>, TranslationKey> = {
  accepted: 'youAccepted',
  declined: 'youDeclined',
  withdrawn: 'youWithdrew',
  noResponse: 'youNoResponse',
  ringing: 'ringing',
  retrying: 'retrying',
};

export default function CalloutScreen() {
  const { t, preferences } = usePreferences();
  const { state, dispatch, incident, status } = useMyCallout();
  const [tab, setTab] = useState<Tab>('general');
  const [confirming, setConfirming] = useState(false);
  const [navigationFailed, setNavigationFailed] = useState(false);

  if (!incident || !status) {
    return (
      <Screen title={t('callout')}>
        <IncidentCard />
      </Screen>
    );
  }

  const answer = (value: Answer) => dispatch({ type: 'answer', answer: value, now: Date.now() });
  const allowed = allowedAnswers(status);
  const navigate = () => {
    setNavigationFailed(false);
    Linking.openURL(navigationUrl(preferences.navigationApp, incident.place)).catch(() =>
      setNavigationFailed(true),
    );
  };
  const navigation = (
    <>
      <Button
        tone="accept"
        icon="navigate"
        label={`${t('startNavigation')} (${preferences.navigationApp})`}
        onPress={navigate}
      />
      {navigationFailed && <Txt accessibilityRole="alert">{t('navigationFailed')}</Txt>}
    </>
  );

  return (
    <Screen
      title={t('callout')}
      header={
        <Segments options={tabs.map((v) => ({ value: v, label: t(v) }))} value={tab} onChange={setTab} />
      }
    >
      {tab === 'general' && (
        <>
          <Card>
            <Txt variant="title">{t(myStatusText[status])}</Txt>
            {status === 'accepted' && navigation}
            <View style={{ flexDirection: 'row', gap: 10 }}>
              {allowed.includes('accepted') && (
                <Button
                  grow
                  tone="accept"
                  icon="accepted"
                  label={t('accept')}
                  onPress={() => answer('accepted')}
                />
              )}
              {allowed.includes('declined') && (
                <Button
                  grow
                  tone="danger"
                  icon="declined"
                  label={t('decline')}
                  onPress={() => answer('declined')}
                />
              )}
            </View>
            {allowed.includes('withdrawn') && (
              <Button label={t('withdraw')} onPress={() => setConfirming(true)} />
            )}
          </Card>
          <Txt variant="title">{incident.title}</Txt>
          <Txt>{formatDateTime(incident.createdAt)}</Txt>
          <View>
            <Txt variant="muted">{t('smsText')}</Txt>
            <Txt>{incident.message}</Txt>
          </View>
          <View>
            <Txt variant="muted">{t('sentFrom')}</Txt>
            <Txt variant="strong">{incident.senderPhone}</Txt>
          </View>
        </>
      )}
      {tab === 'map' && (
        <>
          <Card>
            <Txt variant="muted">{t('where')}</Txt>
            <Txt variant="title">{incident.place}</Txt>
          </Card>
          {navigation}
        </>
      )}
      {tab === 'members' && (
        <MemberList
          items={state.members
            .map((member) => ({ member, status: statusOf(incident, member, state.now) }))
            .sort((a, b) => order.indexOf(a.status) - order.indexOf(b.status))
            .map((i) => ({
              ...i,
              detail: `${t(i.status)} · ${t(i.member.isDriver ? 'driver' : 'paramedic')}`,
            }))}
        />
      )}
      <Sheet visible={confirming} onClose={() => setConfirming(false)} title={t('withdrawConfirm')}>
        <Button
          tone="danger"
          label={t('withdraw')}
          onPress={() => {
            answer('withdrawn');
            setConfirming(false);
          }}
        />
      </Sheet>
    </Screen>
  );
}
