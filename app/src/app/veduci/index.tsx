import { useRouter } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { MemberList, VehicleRow } from '@/components/rows';
import { Screen } from '@/components/screen';
import { StationStats } from '@/components/station-stats';
import { Button, Card, Sheet, Stat, Txt } from '@/components/ui';
import { DEMO_POLICY } from '@/data/mock';
import { summarizeCrews } from '@/domain/crews';
import { countStatuses } from '@/domain/status';
import type { Incident, MemberStatus } from '@/domain/types';
import type { TranslationKey } from '@/i18n';
import { formatDateTime } from '@/i18n/format';
import { statusOf, useDemo } from '@/state/demo';
import { usePreferences } from '@/state/preferences';
import { fixed, statusColors } from '@/theme/colors';

const groups: readonly { status: MemberStatus; title: TranslationKey }[] = [
  { status: 'accepted', title: 'groupAccepted' },
  { status: 'noResponse', title: 'noResponse' },
  { status: 'ringing', title: 'ringing' },
  { status: 'retrying', title: 'retrying' },
  { status: 'declined', title: 'declined' },
  { status: 'withdrawn', title: 'withdrawn' },
  { status: 'offDuty', title: 'groupOffDuty' },
];

function ActiveIncident({ incident }: { incident: Incident }) {
  const { t, colors } = usePreferences();
  const { state, dispatch } = useDemo();
  const [ending, setEnding] = useState(false);
  const { members, vehicles, now } = state;

  const c = countStatuses(incident, members, now, DEMO_POLICY);
  const contacted = members.length - c.offDuty;
  const refused = c.declined + c.withdrawn;
  const waiting = c.ringing + c.retrying;
  const crews = summarizeCrews(
    members.filter((m) => statusOf(incident, m, now) === 'accepted'),
    vehicles,
  );
  const shortage = crews.issue !== 'allCovered';

  return (
    <>
      <Card>
        <Txt variant="muted">{formatDateTime(incident.createdAt)}</Txt>
        <Txt variant="title">{incident.title}</Txt>
        <Txt>{incident.place}</Txt>
        <View
          aria-hidden
          style={{
            flexDirection: 'row',
            height: 14,
            borderRadius: 7,
            overflow: 'hidden',
            backgroundColor: colors.line,
          }}
        >
          {(
            [
              ['accepted', c.accepted],
              ['declined', refused],
              ['noResponse', c.noResponse],
              ['ringing', waiting],
            ] as const
          ).map(([status, n]) => (
            <View key={status} style={{ flex: n, backgroundColor: statusColors[status].bg }} />
          ))}
        </View>
        <Txt variant="muted">{t('answeredOf', { n: c.accepted + refused, total: contacted })}</Txt>
      </Card>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <Stat value={c.accepted} label={t('coming')} />
        <Stat value={refused} label={t('notComing')} />
      </View>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <Stat value={waiting} label={t('waiting')} />
        <Stat value={c.noResponse} label={t('notResponding')} />
      </View>
      <Card style={shortage && { borderWidth: 3, borderColor: fixed.amber }}>
        <Txt variant="title">{t('fullCrews', { n: crews.crews, total: crews.readyVehicles })}</Txt>
        <Txt variant="strong">
          {shortage ? '⚠ ' : ''}
          {t(crews.issue)}
        </Txt>
        <Txt variant="muted">{t('acceptedBreakdown', { d: crews.drivers, p: crews.paramedics })}</Txt>
      </Card>
      {c.noResponse > 0 && (
        <Button
          icon="retrying"
          label={`${t('recall')} (${c.noResponse})`}
          onPress={() => dispatch({ type: 'recall', now: Date.now() })}
        />
      )}
      {groups.map(({ status, title }) => {
        const list = members.filter((m) => statusOf(incident, m, now) === status);
        if (list.length === 0) return null;
        return (
          <View key={status}>
            <Txt variant="heading">
              {t(title)} ({list.length})
            </Txt>
            <MemberList
              items={list.map((member) => ({
                member,
                status,
                detail: t(member.isDriver ? 'driver' : 'paramedic'),
              }))}
            />
          </View>
        );
      })}
      <Button label={t('endIncident')} onPress={() => setEnding(true)} />
      <Sheet visible={ending} onClose={() => setEnding(false)} title={t('endConfirm')}>
        <Button
          tone="danger"
          label={t('endIncident')}
          onPress={() => dispatch({ type: 'end', now: Date.now() })}
        />
      </Sheet>
    </>
  );
}

export default function LeadHome() {
  const { t } = usePreferences();
  const { state } = useDemo();
  const router = useRouter();
  return (
    <Screen title={t('control')}>
      {state.incident ? (
        <ActiveIncident incident={state.incident} />
      ) : (
        <>
          <Card>
            <Txt variant="title">{t('noIncident')}</Txt>
            <Txt variant="muted">{t('onlyAuthorised')}</Txt>
            <Button
              tone="danger"
              icon="bell"
              label={t('declare')}
              onPress={() => router.navigate('/veduci/nova')}
            />
          </Card>
          <StationStats />
          <View>
            {state.vehicles.map((v) => (
              <VehicleRow key={v.id} vehicle={v} />
            ))}
          </View>
        </>
      )}
    </Screen>
  );
}
