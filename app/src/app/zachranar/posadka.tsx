import { useState } from 'react';
import { View } from 'react-native';

import { MemberList, VehicleRow } from '@/components/rows';
import { Screen } from '@/components/screen';
import { Segments } from '@/components/ui';
import { useDemo } from '@/state/demo';
import { usePreferences } from '@/state/preferences';

type Tab = 'onDuty' | 'offDuty';
const tabs: readonly Tab[] = ['onDuty', 'offDuty'];

export default function CrewScreen() {
  const { t } = usePreferences();
  const { members, vehicles } = useDemo().state;
  const [tab, setTab] = useState<Tab>('onDuty');
  const on = tab === 'onDuty';
  return (
    <Screen
      title={t('crew')}
      header={
        <Segments options={tabs.map((v) => ({ value: v, label: t(v) }))} value={tab} onChange={setTab} />
      }
    >
      <View>
        {vehicles
          .filter((v) => v.ready === on)
          .map((v) => (
            <VehicleRow key={v.id} vehicle={v} />
          ))}
        <MemberList
          items={members
            .filter((m) => m.onDuty === on)
            .map((member) => ({ member, status: tab, detail: t(member.isDriver ? 'driver' : 'paramedic') }))}
        />
      </View>
    </Screen>
  );
}
