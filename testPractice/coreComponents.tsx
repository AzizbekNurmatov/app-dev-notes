import { View, Text, Image, TextInput, StyleSheet } from 'react-native';
import { useState } from 'react';

export default function CoreComponentsDemo() {
  // 1. Controlled Component Pattern: React manages the state
  const [text, setText] = useState('');

  return (
    // View: The container (Flexbox column by default)
    <View style={styles.container}>
      
      {/* Text: Inheritance exception. "World" inherits color from parent, but adds bold. */}
      <Text style={{ color: 'blue' }}>
        Hello <Text style={{ fontWeight: 'bold' }}>World</Text>
      </Text>

      {/* Text: Truncation prop for long text */}
      <Text numberOfLines={1}>
        This is a very long text that will be cut off with dots...
      </Text>

      {/* Image: Remote images MUST have width/height or they are invisible */}
      <Image 
        source={{ uri: 'https://reactnative.dev/img/logo-og.png' }} 
        style={{ width: 50, height: 50 }} 
        resizeMode="contain" 
      />

      {/* TextInput: Controlled via state */}
      <TextInput
        value={text}                    // Read from state
        onChangeText={setText}          // Write to state
        placeholder="Type here..."      // Grey hint text
        secureTextEntry={true}          // Hides password characters
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20, // Unitless dimensions (dp)
  },
});