import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Counter from "./src/Components/Counter.js"
import Inputetest from "./src/Components/Inputtext.js"
import Flatlistdata from "./src/Components/Flatlistdata.js"
import Sectionlistdata from "./src/Components/Sectionlistdata.js"
import Staticgrid from "./src/Components/Staticgrid.js"
import Dynamicgrid from "./src/Components/Dynamicgrid.js"
import Flatlistwithprops from "./src/Components/flatlistwithprops.js"
const App = () => {

  const UserDetails = {
    name:"Alww",
    age:29,
    email:"alww@gmail.com"
  }

  const Vitamiens = ["apple", "bnana", "mango"]
  return (
    <ScrollView>
    <View style={{marginLeft:40, marginTop:20}}>
      <Text>App</Text>

      {/* <Data UserDetails={UserDetails}/> */}
      <Data Vitamiens={Vitamiens}/>
      <Counter/>
      <Inputetest/>
      {/* <Flatlistdata/> */}
      <Staticgrid/>
      <Dynamicgrid/>
      <Flatlistwithprops/>
      <Sectionlistdata/>
      
    </View>
    </ScrollView>
  )
}

export default App

const Data = (props)=> {
  return(
    <View>
      {/* <Text>{props.UserDetails.name}</Text>
      <Text>{props.UserDetails.age}</Text>
      <Text>{props.UserDetails.email}</Text> */}
      <Text>{props.Vitamiens[0]}</Text>
    </View>
  )
}

const styles = StyleSheet.create({})