import { SectionList, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Userdata from "./Data.json"
const Sectionlistdata = () => {
  return (
    <View>
      <Text>Sectionlistdataz</Text>
      <SectionList
      sections={Userdata}
      renderItem={({item})=>
      <View><Text>{item.name}</Text></View>}
      renderSectionHeader={({section:{title}})=>(
        <Text>{title}</Text>
      )}
      />
    </View>
  )
}

export default Sectionlistdata

const styles = StyleSheet.create({})