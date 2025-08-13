import 'react-native-reanimated';
import { Link } from 'expo-router';
import { View, Text, Button } from 'react-native';

export default function Dashboard() {
  return (
    <View style={{ padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 24, fontWeight: '600' }}>Narrowboat Watch</Text>
      <Text>Quick links:</Text>
      <Link href="/alerts">Alerts</Link>
      <Link href="/groups">Groups</Link>
      <Link href="/boat/boat_1">Boat Detail (demo)</Link>
    </View>
  );
}
