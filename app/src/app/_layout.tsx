import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { DemoProvider, useDemo } from '@/state/demo';
import { PreferencesProvider } from '@/state/preferences';

function Routes() {
  const { role } = useDemo().state;
  return (
    <>
      {/* Hore je vždy žltý pás ukážky, preto tmavé písmo. */}
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false, animation: 'none' }}>
        <Stack.Protected guard={role === null}>
          <Stack.Screen name="index" />
        </Stack.Protected>
        <Stack.Protected guard={role === 'medic'}>
          <Stack.Screen name="zachranar" />
        </Stack.Protected>
        <Stack.Protected guard={role === 'lead'}>
          <Stack.Screen name="veduci" />
        </Stack.Protected>
      </Stack>
    </>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <PreferencesProvider>
        <DemoProvider>
          <Routes />
        </DemoProvider>
      </PreferencesProvider>
    </SafeAreaProvider>
  );
}
