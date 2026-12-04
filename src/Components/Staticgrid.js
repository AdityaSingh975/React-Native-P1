import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const Staticgrid = () => {
  return (
    <View>
      <Text>Staticgrid</Text>
      <View style={styles.heading}>
        <Text style={styles.text}>Always</Text>
        <Text style={styles.text}>Always</Text>
        <Text style={styles.text}>Always</Text>
        <Text style={styles.text}>Always</Text> 
        <Text style={styles.text}>Always</Text>
        <Text style={styles.text}>Always</Text>
        <Text style={styles.text}>Always</Text>
        <Text style={styles.text}>Always</Text>
        <Text style={styles.text}>Always</Text>
        <Text style={styles.text}>Always</Text>
      </View>
    </View>
  )
}

export default Staticgrid

const styles = StyleSheet.create({
    heading:{
        flex:1,
        flexDirection:"row",
        flexWrap:"wrap",
    },
    text:{
        fontSize:25,
        backgroundColor:"blue",
        color:"#fff",
        margin:5,
        padding:5,
        width:120,
        height:120,
        textAlignVertical:"center",
        textAlign:"center",
    }
})