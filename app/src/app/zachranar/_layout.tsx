import { useRouter } from 'expo-router';
import { Tabs } from 'expo-router/js-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { View } from 'react-native';

import { RingingOverlay } from '@/components/ringing-overlay';
import { tabBarOptions, tabIcon } from '@/components/tab-options';
import { useMyCallout } from '@/state/demo';
import { usePreferences } from '@/state/preferences';

export default function MedicLayout() {
  const { t, colors } = usePreferences();
  const insets = useSafeAreaInsets();
  const { status, ringing } = useMyCallout();
  const router = useRouter();
  const waiting = status === 'ringing' || status === 'retrying' || status === 'noResponse';
  return (
    <View style={{ flex: 1 }}>
      <View
        style={{ flex: 1 }}
        aria-hidden={ringing}
        importantForAccessibility={ringing ? 'no-hide-descendants' : 'auto'}
      >
        <Tabs screenOptions={tabBarOptions(colors, insets.bottom)}>
          <Tabs.Screen name="index" options={{ title: t('home'), tabBarIcon: tabIcon('home') }} />
          <Tabs.Screen
            name="vyjazdy"
            options={{
              title: t('callouts'),
              tabBarIcon: tabIcon('calendar'),
              tabBarBadge: waiting ? 1 : undefined,
            }}
          />
          <Tabs.Screen name="posadka" options={{ title: t('crew'), tabBarIcon: tabIcon('users') }} />
          <Tabs.Screen name="nastavenia" options={{ title: t('settings'), tabBarIcon: tabIcon('gear') }} />
          <Tabs.Screen name="vyjazd" options={{ title: t('callout'), href: null }} />
        </Tabs>
      </View>
      <RingingOverlay onAnswered={() => router.navigate('/zachranar/vyjazd')} />
    </View>
  );
}
