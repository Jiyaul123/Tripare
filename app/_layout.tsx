import { GluestackUIProvider } from "@/components/ui/gluestack-ui-provider";
import "@/global.css";
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/useColorScheme';

const client = new QueryClient();

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  if (!loaded) {
    return null;
  }

  return (
    <GluestackUIProvider mode="light"><ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <QueryClientProvider client={client}>
        <StatusBar style="auto" />
        <Stack screenOptions={{
          headerStyle: { backgroundColor: '#0B0F14' },
          headerTintColor: '#FFFFFF',
          contentStyle: { backgroundColor: '#0E141B' }
        }}>
          <Stack.Screen name="index" options={{ title: 'SpaceX Launches' }} />
          <Stack.Screen name="launch/[id]" options={{ title: 'Launch' }} />
        </Stack>
      </QueryClientProvider>
    </ThemeProvider>
    </GluestackUIProvider>
  );
}
