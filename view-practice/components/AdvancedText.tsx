import { Alert, StyleSheet, Text, View } from 'react-native'
import React from 'react'

const AdvancedText = () => {
    const handlePress = () => {
        Alert.alert('Link Pressed!', 'You clicked on the interactive text.'); }
  return (
    <View style={styles.container}>
      <Text selectable={true} style={styles.longPressText}>Long press this text to copy it.</Text>
      <Text onPress={handlePress} style={styles.onPressText}>Click here for "Read More"...</Text>
      <Text accessibilityLabel='Important notice about font scaling.'>This text ignores system-level font size changes.</Text>
    </View>
  )
}

export default AdvancedText

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#d1d1d1',
        height: 400, 
        //justifyContent: 'space-between',
        gap: 20,
    },
    longPressText: {
        fontSize: 20,
    },
    onPressText: {
        fontSize: 25,
    },
    accessibilityText: {
        fontSize: 15,
    },
})