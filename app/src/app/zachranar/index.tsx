import { View } from 'react-native';

import { DutySwitch } from '@/components/duty-switch';
import { IncidentCard } from '@/components/incident-card';
import { VehicleRow } from '@/components/rows';
import { Screen } from '@/components/screen';
import { StationStats } from '@/components/station-stats';
import { Txt } from '@/components/ui';
import { useMyCallout } from '@/state/demo';
import { usePreferences } from '@/state/preferences';

export default function MedicHome() {
  const { t } = usePreferences();
  const { state, me } = useMyCallout();
  return (
    <Screen title={t('home')}>
      <DutySwitch />
      <Txt variant="muted" style={{ textAlign: 'center' }}>
        {t(me.onDuty ? 'onDutyHint' : 'offDutyHint')}
      </Txt>
      <IncidentCard />
      <StationStats />
      <View>
        {state.vehicles.map((v) => (
          <VehicleRow key={v.id} vehicle={v} />
        ))}
      </View>
    </Screen>
  );
}
