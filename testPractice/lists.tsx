import { FlatList, Text, View } from 'react-native';

const USERS = [
  { id: '1', name: 'Alice' },
  { id: '2', name: 'Bob' },
  // Imagine 1000 more items here...
];

export default function ListDemo() {
  return (
    <FlatList
      // 1. data: The raw array of info
      data={USERS}
      
      // 2. keyExtractor: Unique string ID so React can recycle views efficiently
      keyExtractor={(item) => item.id}
      
      // 3. renderItem: How to draw ONE row. Runs lazily as you scroll.
      renderItem={({ item }) => (
        <View style={{ padding: 20 }}>
          <Text>{item.name}</Text>
        </View>
      )}
    />
  );
}