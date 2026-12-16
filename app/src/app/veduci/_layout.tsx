import { Tabs } from 'expo-router/js-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { tabBarOptions, tabIcon } from '@/components/tab-options';
import { usePreferences } from '@/state/preferences';

export default function LeadLayout() {
  const { t, colors } = usePreferences();
  const insets = useSafeAreaInsets();
  return (
    <Tabs screenOptions={tabBarOptions(colors, insets.bottom)}>
      <Tabs.Screen name="index" options={{ title: t('control'), tabBarIcon: tabIcon('home') }} />
      <Tabs.Screen name="nova" options={{ title: t('newCallout'), tabBarIcon: tabIcon('bell') }} />
      <Tabs.Screen name="nastavenia" options={{ title: t('settings'), tabBarIcon: tabIcon('gear') }} />
    </Tabs>
  );
}
