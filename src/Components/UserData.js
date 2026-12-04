import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const UserData = (props) => {
  return (
    <View style={styles.box}>
      <Text style={styles.item}>{props.item.name}</Text>
      <Text style={styles.item}>{props.item.email}</Text>
      {/* <Text>{props.item.address}</Text> */}
    </View>
  )
}

export default UserData

const styles = StyleSheet.create({
    item:{
        fontSize:20,
        color:"orang",
        flex:1,
        margin:2,
        textAlign:"center",
    },
    box:{
        flexDirection:"row",
        borderWidth:2,
        borderColor:"orange",
        marginBottom:10,
        
    }
})