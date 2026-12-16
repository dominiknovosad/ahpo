import type { ColorValue } from 'react-native';

import type { Colors } from '@/theme/colors';

import { Icon, type IconName } from './icon';

export const tabBarOptions = (colors: Colors, bottomInset: number) => ({
  headerShown: false,
  tabBarActiveTintColor: colors.accent,
  tabBarInactiveTintColor: colors.text,
  tabBarStyle: {
    backgroundColor: colors.bar,
    borderTopColor: colors.line,
    height: 66 + bottomInset,
    paddingTop: 4,
  },
  tabBarLabelStyle: { fontSize: 13, fontWeight: '600' as const },
});

export const tabIcon = (name: IconName) =>
  function TabIcon({ color }: { color: ColorValue }) {
    return <Icon name={name} size={26} color={String(color)} />;
  };
