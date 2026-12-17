import { useState } from 'react';
import { View } from 'react-native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import {
  useFonts,
  Poppins_400Regular,
  Poppins_500Medium,
  Poppins_600SemiBold,
  Poppins_700Bold,
} from '@expo-google-fonts/poppins';
import SplashView from '../components/SplashView';
import { colors } from '../theme';

export default function RootLayout() {
  const [loaded] = useFonts({
    Poppins_400Regular,
    Poppins_500Medium,
    Poppins_600SemiBold,
    Poppins_700Bold,
  });
  const [splashDone, setSplashDone] = useState(false);

  if (!loaded) return <View style={{ flex: 1, backgroundColor: colors.bg }} />;

  if (!splashDone) {
    return (
      <>
        <StatusBar style="dark" />
        <SplashView onDone={() => setSplashDone(true)} />
      </>
    );
  }

  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg } }}
      >
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="onboarding" options={{ gestureEnabled: false }} />
        <Stack.Screen name="hasil" />
        <Stack.Screen name="summary" />
        <Stack.Screen name="item/[id]" />
        <Stack.Screen name="olah/[metode]" />
      </Stack>
    </>
  );
}