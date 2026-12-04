import { FlatList, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Userdata from "../Components/UserData.js"

const flatlistwithprops = () => {
  const User = [
     {
    "id": 1,
    "name": "Rahul Sharma",
    "email": "rahul@gmail.com",
    "address": "Delhi, India"
  },
  {
    "id": 2,
    "name": "Amit Verma",
    "email": "amit@gmail.com",
    "address": "Mumbai, India"
  },
  {
    "id": 3,
    "name": "Priya Singh",
    "email": "priya@gmail.com",
    "address": "Agra, India"
  },
  {
    "id": 4,
    "name": "Neha Gupta",
    "email": "neha@gmail.com",
    "address": "Jaipur, India"
  },
  {
    "id": 5,
    "name": "Rohit Kumar",
    "email": "rohit@gmail.com",
    "address": "Lucknow, India"
  },
  ]
  return (
    <View>
      <Text>flatlistwithprops</Text>
      <FlatList
      data={User}
      renderItem={({item})=><Userdata item={item}/>}
      />
    </View>
  )
}

export default flatlistwithprops

const styles = StyleSheet.create({})