import { Button, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'

const Counter = () => {
    const [count, setcount] = useState(0);
  return (
    <View>
      <Text style={{color:"red"}}>Counter:- {count}</Text>
      <Button color={"green"} title='count' onPress={()=>setcount(count+1)}/>
    </View>
  )
}

export default Counter

const styles = StyleSheet.create({
 
})