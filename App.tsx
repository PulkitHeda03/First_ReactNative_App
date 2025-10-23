import React from "react";
import { View, Text, StyleSheet, useColorScheme } from 'react-native'

function App() {

  const style = StyleSheet.create({
    container: {
      flex: 1,
      flexDirection: 'row',
      padding: 10,
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      backgroundColor: '#285625ff'
    }
  })

  return (

    <View style={style.container}>

      <Text style={{
        fontWeight: 600,
        fontSize: 20,
        borderBottomWidth: 2,
      }}>Hello World!</Text>

      <Text style={{
        fontWeight: 600,
        fontSize: 20,
        color: '#9fa614ff'
      }}>Hello World!</Text>

    </View>

  )
}

export default App;