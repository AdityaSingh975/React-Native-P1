import { FlatList, StyleSheet, Text, View } from 'react-native'
import React from 'react'

const Flatlistdata = () => {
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
  {
    "id": 6,
    "name": "Anjali Patel",
    "email": "anjali@gmail.com",
    "address": "Ahmedabad, India"
  },
  {
    "id": 7,
    "name": "Vikas Yadav",
    "email": "vikas@gmail.com",
    "address": "Noida, India"
  },
  {
    "id": 8,
    "name": "Sneha Mishra",
    "email": "sneha@gmail.com",
    "address": "Kanpur, India"
  },
  {
    "id": 9,
    "name": "Karan Malhotra",
    "email": "karan@gmail.com",
    "address": "Chandigarh, India"
  },
  {
    "id": 10,
    "name": "Pooja Rani",
    "email": "pooja@gmail.com",
    "address": "Bhopal, India"
  },
  {
    "id": 11,
    "name": "Arjun Mehta",
    "email": "arjun@gmail.com",
    "address": "Pune, India"
  },
  {
    "id": 12,
    "name": "Simran Kaur",
    "email": "simran@gmail.com",
    "address": "Amritsar, India"
  },
  {
    "id": 13,
    "name": "Deepak Singh",
    "email": "deepak@gmail.com",
    "address": "Hathras, India"
  },
  {
    "id": 14,
    "name": "Kavita Sharma",
    "email": "kavita@gmail.com",
    "address": "Mathura, India"
  },
  {
    "id": 15,
    "name": "Manish Jain",
    "email": "manish@gmail.com",
    "address": "Indore, India"
  },
  {
    "id": 16,
    "name": "Riya Agarwal",
    "email": "riya@gmail.com",
    "address": "Gurgaon, India"
  },
  {
    "id": 17,
    "name": "Sandeep Kumar",
    "email": "sandeep@gmail.com",
    "address": "Patna, India"
  },
  {
    "id": 18,
    "name": "Nisha Verma",
    "email": "nisha@gmail.com",
    "address": "Varanasi, India"
  },
  {
    "id": 19,
    "name": "Mohit Chauhan",
    "email": "mohit@gmail.com",
    "address": "Dehradun, India"
  },
  {
    "id": 20,
    "name": "Shivani Gupta",
    "email": "shivani@gmail.com",
    "address": "Kolkata, India"
  }
]
  return (
    <View style={styles.container}>
      <Text>Flatlistdata</Text>
      <FlatList
      data = {User}
    //   numColumns={2}
    // horizontal={true}

       keyExtractor={(item) => item.id.toString()}


       //
        ListHeaderComponent={() => (
    <Text style={{fontSize: 25, fontWeight: 'bold'}}>
      My Users
      {/* ListHeaderComponent displays content at the top of the FlatList. */}

{/* For example, you want to display the heading "My Users" before the user list. */}
    </Text>
  )}

//   
   ListFooterComponent={() => (
    <Text style={{textAlign: 'center', padding: 20}}>
      End of User List
      {/* displays content at the bottom of the FlatList. */}

{/* For example, display "End of User List". */}
    </Text>
  )}

//   

      renderItem={({item})=><View style={styles.card}>

        <Text style={styles.name}>Name :-  {item.name}</Text>
        <Text>Email :-  {item.email}</Text>
        <Text>Address :-  {item.address}</Text>
      </View>}

    //   
        ItemSeparatorComponent={() => (
    <View
      style={{
        height: 1,
        backgroundColor: 'black'
      }}
    />
  )}

//   
      />
    </View>
    
  )
}

export default Flatlistdata

const styles = StyleSheet.create({
   container: {
    // flex:1,
    height:300,
    backgroundColor: '#f5f5f5',
    // alignItems:"center",
    marginRight:20,
    marginBottom:50
    
  },

  heading: {
    fontSize: 25,
    fontWeight: 'bold',
    marginBottom: 15
  },

  card: {
    backgroundColor: 'white',
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
    elevation: 3
  },

  name: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5
  }

})