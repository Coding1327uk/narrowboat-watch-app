import 'react-native-reanimated';
import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack screenOptions={{ headerShown: true }}>
      <Stack.Screen name="index" options={{ title: 'Dashboard' }} />
      <Stack.Screen name="boat/[id]" options={{ title: 'Boat Detail' }} />
      <Stack.Screen name="alerts/index" options={{ title: 'Alerts' }} />
      <Stack.Screen name="groups/index" options={{ title: 'Groups' }} />
    </Stack>
  );
}
