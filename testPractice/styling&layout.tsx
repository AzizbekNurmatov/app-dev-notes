import { View, Text, StyleSheet } from 'react-native';

export default function StylingDemo() {
  return (
    // Even though the View has backgroundColor 'red', Text inside does NOT inherit it.
    // Text must be styled separately.
    <View style={styles.card}>
      <Text style={styles.text}>I am styled separately!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    // CamelCase properties (backgroundColor, not background-color)
    backgroundColor: '#f0f0f0', 
    marginTop: 20,
    
    // Flexbox defaults in React Native: Column, not Row
    flexDirection: 'column', 
    alignItems: 'center',
  },
  text: {
    // Unitless dimensions (no 'px')
    fontSize: 16, 
    fontWeight: 'bold',
  }
});