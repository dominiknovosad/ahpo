import { View } from 'react-native';

import { IncidentCard } from '@/components/incident-card';
import { Row } from '@/components/rows';
import { Screen } from '@/components/screen';
import { Txt } from '@/components/ui';
import { formatDateTime } from '@/i18n/format';
import { statusOf, useMyCallout } from '@/state/demo';
import { usePreferences } from '@/state/preferences';

export default function CalloutsScreen() {
  const { t } = usePreferences();
  const { state, me } = useMyCallout();
  const mine = state.history.filter((i) => i.calledIds.includes(me.id));
  return (
    <Screen title={t('callouts')}>
      <IncidentCard />
      <Txt variant="heading">{t('previous')}</Txt>
      {mine.length === 0 && <Txt variant="muted">{t('nonePrevious')}</Txt>}
      <View>
        {mine.map((i) => {
          const s = statusOf(i, me, state.now);
          // Po ukončení už nič nezvoní: kto neodpovedal, nereagoval.
          const status = s === 'ringing' || s === 'retrying' ? 'noResponse' : s;
          return (
            <Row
              key={i.id}
              status={status}
              title={i.title}
              detail={`${formatDateTime(i.createdAt)} · ${t(status)}`}
            />
          );
        })}
      </View>
    </Screen>
  );
}
