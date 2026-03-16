import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const BasicText = () => {
  return (
    <View style={styles.viewContainer}>
      <Text style={styles.welcomeText}>Welcome to React Native</Text>
      <Text style={styles.parentContainer}>This is parent text 
        that is blue. <Text style={styles.childText}>This child is blue AND bold.</Text></Text>
        <Text numberOfLines={2} style={styles.longText}>this is a very long paragraph that will be 
            truncated after two lines because we used the numberOfLines...</Text>
    </View>
  )
}

export default BasicText

const styles = StyleSheet.create({
    viewContainer: {
        //display: 'flex',
        flexDirection: 'column',   
        marginBottom: 20,
        gap: 50,
    },
    parentContainer: {
        color: 'blue',
        fontSize: 20,
    },
    welcomeText: {
        fontWeight: 'bold',
        fontSize: 30,
    },
    childText: {
        fontWeight: 'bold',
    },
    longText: {
        fontSize: 17,
        flexWrap: 'wrap',
    },
})