import { View } from 'react-native';

import { useDemo } from '@/state/demo';
import { usePreferences } from '@/state/preferences';

import { Stat } from './ui';

export function StationStats() {
  const { t } = usePreferences();
  const { members, vehicles } = useDemo().state;
  const onDuty = members.filter((m) => m.onDuty);
  return (
    <View style={{ flexDirection: 'row', gap: 8 }}>
      <Stat value={onDuty.length} label={t('peopleOnDuty')} />
      <Stat value={onDuty.filter((m) => m.isDriver).length} label={t('drivers')} />
      <Stat value={vehicles.filter((v) => v.ready).length} label={t('vehiclesReady')} />
    </View>
  );
}
