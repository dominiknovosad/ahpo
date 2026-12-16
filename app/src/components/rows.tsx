import { useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import type { Member, MemberStatus, Vehicle } from '@/domain/types';
import { usePreferences } from '@/state/preferences';
import { statusColors } from '@/theme/colors';

import { AmbulanceIcon, Icon, type IconName } from './icon';
import { Button, Sheet, Txt } from './ui';

export function StatusDot({ status }: { status: MemberStatus | 'onDuty' }) {
  const c = statusColors[status === 'onDuty' ? 'accepted' : status];
  return (
    <View style={[styles.dot, { backgroundColor: c.bg }]}>
      <Icon name={status satisfies IconName} size={20} color={c.fg} />
    </View>
  );
}

export function Row(props: {
  status: MemberStatus | 'onDuty';
  title: string;
  detail: string;
  right?: ReactNode;
}) {
  const { colors } = usePreferences();
  return (
    <View style={[styles.row, { borderBottomColor: colors.line }]}>
      <StatusDot status={props.status} />
      <View style={styles.grow}>
        <Txt variant="strong">{props.title}</Txt>
        <Txt variant="muted">{props.detail}</Txt>
      </View>
      {props.right}
    </View>
  );
}

export function VehicleRow({ vehicle }: { vehicle: Vehicle }) {
  const { t, colors } = usePreferences();
  const state = t(vehicle.ready ? 'vehicleReady' : 'vehicleOut');
  return (
    <Row
      status={vehicle.ready ? 'onDuty' : 'offDuty'}
      title={vehicle.plate}
      detail={vehicle.reason ? `${state}: ${vehicle.reason}` : state}
      right={<AmbulanceIcon color={colors.text} background={colors.bg} label={t('vehicle')} />}
    />
  );
}

/** Zoznam ľudí. Ťuknutie na meno ponúkne hovor, v ukážke sa však nikam nevolá. */
export function MemberList({
  items,
}: {
  items: { member: Member; status: MemberStatus | 'onDuty'; detail: string }[];
}) {
  const { t, colors } = usePreferences();
  const [selected, setSelected] = useState<Member | null>(null);
  const [dialled, setDialled] = useState(false);
  const open = (m: Member) => {
    setDialled(false);
    setSelected(m);
  };
  return (
    <View>
      {items.map(({ member, status, detail }) => (
        <Pressable key={member.id} accessibilityRole="button" onPress={() => open(member)}>
          <Row
            status={status}
            title={member.name}
            detail={detail}
            right={
              member.isDriver && (
                <AmbulanceIcon color={colors.text} background={colors.bg} label={t('driver')} />
              )
            }
          />
        </Pressable>
      ))}
      <Sheet visible={selected !== null} onClose={() => setSelected(null)} title={selected?.name ?? ''}>
        {dialled ? (
          <Txt style={styles.center}>{t('demoCall')}</Txt>
        ) : (
          <Button
            icon="phone"
            label={`${t('dial')} ${selected?.phone ?? ''}`}
            onPress={() => setDialled(true)}
          />
        )}
      </Sheet>
    </View>
  );
}

const styles = StyleSheet.create({
  dot: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 64,
    paddingVertical: 8,
    borderBottomWidth: 1,
  },
  grow: { flex: 1 },
  center: { textAlign: 'center' },
});
