import { StyleSheet, Text, View , TextInput, TouchableOpacity} from 'react-native'
import React from 'react'
import { Ionicons } from '@expo/vector-icons';


const InputBar = () => {
  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Tell me whats on your mind"
        style={styles.input}
      />
      <TouchableOpacity style={styles.micButton}
      onPress = {() => { console.log("Mic pressed");
       }}
      > 
        <Ionicons name="mic" size={35} color="#0d1b2a" />
      </TouchableOpacity>
    </View>
  )
}

export default InputBar

const styles = StyleSheet.create({
    container: {
        marginTop: 500,
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
    },
    input: {
        backgroundColor: "#e0e1dd",
        paddingLeft: 20,
        paddingRight: 50,
        paddingVertical: 20,
        borderRadius: 36,
        width: 350,
        fontSize: 18,
        height: 80,
    },
    micButton: {
        position: 'absolute',
        right: 20,
        top: 20,
        zIndex: 10,
    },
})