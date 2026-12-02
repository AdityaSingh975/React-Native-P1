import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'

const Inputtext = () => {
    const [name, setname] = useState("");
    const [email, setemail] = useState("");
    const [password,setpassword]=useState("");
    const [submit, setsubmit] = useState(null);
 const submitdata = () =>{
      const userdata ={
         name,
       email,
       password
      }
      setsubmit(userdata) 
     setname("");
      setemail("");
      setpassword("");
    }

    // const resetdata = () =>{
    //    setname("");
    //   setemail("");
    //   setpassword("");
    // }

   
  return (
    <View>
      <Text style={styles.text}>Welcome React-Native</Text>
        <View>
            <TextInput 
            placeholder='Enter Your Name'
            value={name}
            onChangeText={(text)=>setname(text)}
            />
            <TextInput
             placeholder='Enter Your Email-Id'
             value={email}
             onChangeText={(email)=>setemail(email)}
             />
            <TextInput
             placeholder='Enter Your Password'
             value={password}
             onChangeText={(password)=>setpassword(password)}
             secureTextEntry
             />
           <View style={styles.btncontainer}>
             <TouchableOpacity onPress={()=>submitdata()}>
                <Text style={{borderWidth:1, fontSize:20, width:100, textAlign:"center", color:"green", backgroundColor:"white",shadowColor:"green", elevation:10}}>Submit</Text>
            </TouchableOpacity>
            {/* <TouchableOpacity onPress={()=>resetdata()}>
                <Text style={{borderWidth:1, fontSize:20, width:100, textAlign:"center", color:"red", backgroundColor:"white",shadowColor:"green", elevation:10}}>Reset</Text>
            </TouchableOpacity>; */}
           </View>

        </View>
        {/* <Text style={styles.name}>Name:- {name}</Text>
            <Text style={styles.name}>Email:- {email}</Text>
            <Text style={styles.name}>Password:- {password}</Text> */}
            {submit && (
    <View>
        <Text>Name:- {submit.name}</Text>
        <Text>Email:- {submit.email}</Text>
        <Text>Password:- {submit.password}</Text>
    </View>
)}
    </View>
  )
}

export default Inputtext

const styles = StyleSheet.create({
    text:{
       textAlign:"center",
        marginTop:20,
       fontSize:30,
       fontStyle:"italic"
    },
    name:{
      marginTop:30,
      color:"skyblue",

    },
    btncontainer:{
      flexDirection:"row",
      alignItems:"center",
      justifyContent:"center",
      gap:100,
    }
})