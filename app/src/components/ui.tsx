import type { ReactNode } from 'react';
import { Modal, Pressable, StyleSheet, Text, View, type TextProps, type ViewProps } from 'react-native';

import { useDemo, useMyCallout } from '@/state/demo';
import { usePreferences } from '@/state/preferences';
import { fixed } from '@/theme/colors';

import { Icon, type IconName } from './icon';

type Variant = 'body' | 'title' | 'heading' | 'muted' | 'strong';

export function Txt({
  variant = 'body',
  color,
  style,
  ...rest
}: TextProps & { variant?: Variant; color?: string }) {
  const { colors } = usePreferences();
  return (
    <Text
      accessibilityRole={variant === 'title' || variant === 'heading' ? 'header' : undefined}
      style={[styles[variant], { color: color ?? (variant === 'muted' ? colors.muted : colors.text) }, style]}
      {...rest}
    />
  );
}

export function Card({ style, ...rest }: ViewProps) {
  const { colors } = usePreferences();
  return <View style={[styles.card, { backgroundColor: colors.card }, style]} {...rest} />;
}

const tones = {
  accept: { bg: fixed.green, fg: fixed.white },
  danger: { bg: fixed.red, fg: fixed.white },
};

export function Button(props: {
  label: string;
  onPress: () => void;
  tone?: keyof typeof tones;
  icon?: IconName;
  grow?: boolean;
}) {
  const { colors } = usePreferences();
  const tone = props.tone ? tones[props.tone] : { bg: colors.bg, fg: colors.text };
  return (
    <Pressable
      accessibilityRole="button"
      onPress={props.onPress}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: tone.bg,
          borderColor: props.tone ? tone.bg : colors.line,
          opacity: pressed ? 0.7 : 1,
        },
        props.grow && styles.grow,
      ]}
    >
      {props.icon && <Icon name={props.icon} color={tone.fg} />}
      <Text style={[styles.buttonText, { color: tone.fg }]}>{props.label}</Text>
    </Pressable>
  );
}

/** Voľba jednej z možností. Vybraná má aj fajku, nie iba inú farbu. */
export function Choice<T extends string | number>(props: {
  options: readonly { value: T; label: string; hint?: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  const { colors } = usePreferences();
  return (
    <View accessibilityRole="radiogroup" style={styles.choice}>
      {props.options.map((o) => {
        const checked = o.value === props.value;
        return (
          <Pressable
            key={o.value}
            accessibilityRole="radio"
            accessibilityState={{ checked }}
            aria-checked={checked}
            onPress={() => props.onChange(o.value)}
            style={[
              styles.option,
              { borderColor: checked ? colors.accent : colors.line, backgroundColor: colors.card },
            ]}
          >
            <View style={styles.grow}>
              <Txt variant="strong">{o.label}</Txt>
              {o.hint && <Txt variant="muted">{o.hint}</Txt>}
            </View>
            {checked && <Icon name="accepted" color={colors.accent} />}
          </Pressable>
        );
      })}
    </View>
  );
}

/** Prepínač kariet v hlavičke. */
export function Segments<T extends string>(props: {
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  const { colors } = usePreferences();
  return (
    <View accessibilityRole="tablist" style={styles.segments}>
      {props.options.map((o) => {
        const selected = o.value === props.value;
        return (
          <Pressable
            key={o.value}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            aria-selected={selected}
            onPress={() => props.onChange(o.value)}
            style={[styles.segment, { borderBottomColor: selected ? colors.accent : 'transparent' }]}
          >
            <Txt
              variant={selected ? 'strong' : 'body'}
              color={selected ? colors.accent : colors.text}
              style={styles.center}
            >
              {o.label}
            </Txt>
          </Pressable>
        );
      })}
    </View>
  );
}

export function Stat({ value, label }: { value: number; label: string }) {
  return (
    <Card style={styles.stat}>
      <Txt style={styles.statValue}>{value}</Txt>
      <Txt variant="muted">{label}</Txt>
    </Card>
  );
}

/** Panel zdola na potvrdenie alebo voľbu. Keď záchranárovi zvoní výzva, ustúpi jej. */
export function Sheet(props: { visible: boolean; onClose: () => void; title: string; children?: ReactNode }) {
  const { colors, t } = usePreferences();
  const { role } = useDemo().state;
  const { ringing } = useMyCallout();
  const visible = props.visible && !(role === 'medic' && ringing);
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={props.onClose}>
      <View style={styles.shade}>
        <View accessibilityViewIsModal style={[styles.sheet, { backgroundColor: colors.card }]}>
          <Txt variant="heading" style={styles.center}>
            {props.title}
          </Txt>
          {props.children}
          <Button label={t('cancel')} onPress={props.onClose} />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  body: { fontSize: 17, lineHeight: 24 },
  strong: { fontSize: 17, lineHeight: 24, fontWeight: '700' },
  muted: { fontSize: 15, lineHeight: 21 },
  title: { fontSize: 22, lineHeight: 28, fontWeight: '700' },
  heading: { fontSize: 18, lineHeight: 24, fontWeight: '700' },
  center: { textAlign: 'center' },
  card: { borderRadius: 14, padding: 14, gap: 6 },
  button: {
    minHeight: 56,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  buttonText: { fontSize: 18, fontWeight: '700', textAlign: 'center', flexShrink: 1 },
  grow: { flex: 1 },
  choice: { gap: 8 },
  option: {
    minHeight: 56,
    borderRadius: 12,
    borderWidth: 2,
    paddingHorizontal: 14,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  segments: { flexDirection: 'row' },
  segment: { flex: 1, minHeight: 48, justifyContent: 'center', borderBottomWidth: 4 },
  stat: { flex: 1, padding: 10, gap: 2 },
  statValue: { fontSize: 30, lineHeight: 36, fontWeight: '700' },
  shade: { flex: 1, backgroundColor: '#000a', justifyContent: 'flex-end', padding: 12, paddingBottom: 32 },
  sheet: { borderRadius: 18, padding: 16, gap: 12 },
});
