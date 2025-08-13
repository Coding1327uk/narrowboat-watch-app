import { useLocalSearchParams } from 'expo-router';
import { View, Text } from 'react-native';

export default function BoatDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <View style={{ padding: 16, gap: 8 }}>
      <Text style={{ fontSize: 20, fontWeight: '600' }}>Boat: {id}</Text>
      <Text>Sections: Info, Sensors, Telemetry timeline, Actions</Text>
    </View>
  );
}
