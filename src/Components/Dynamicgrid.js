import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const Dynamicgrid = () => {
    const User = [
        {
            id:1,
            name:"Always"
        },
        {
            id:2,
            name:"Komal",
        },
        {
            id:3,
            name:"ajay"
        }
    ]
  return (
    <View>
      <Text>Dynamicgrid</Text>
      <View style={{flex:1, flexDirection:"row", flexWrap:"wrap"}}>
      {
        User.map((item)=>
            <Text style={styles.item}>{item.name}</Text>
       )
      } 
      </View>
    </View>
  )
}

export default Dynamicgrid

const styles = StyleSheet.create({
    item:{
        fontSize:25,
        backgroundColor:"blue",
        color:"#fff",
        margin:20,
        padding:20,
        height:120,
        width:120,
        textAlignVertical:"center",
        textAlign:"center",
    }
})