
import { getOrders } from '../utils/Cart'
import { useEffect, useState,useCallback } from 'react'
import {StyleSheet, Text, View, Image, ScrollView, TextInput, TouchableOpacity} from 'react-native'
import Ionicons from '@expo/vector-icons/Ionicons'
import { Card } from 'react-native-paper'
import { useFocusEffect } from '@react-navigation/native';
import * as SecureStore from 'expo-secure-store'
import { format } from "date-fns";
 

const MyOrder = ({navigation}) => {
  const [orders, setOrders] = useState([]); 
  useFocusEffect(
    useCallback(() => {
      (async () => {
        const localUser = await SecureStore.getItemAsync("user");
        const result = await getOrders(localUser);
        setOrders(result);
      })();
      return () => {
        // console.log("MyOrder unfocused");
      };
    }, [])
  ); 
  // console.log("orders = "+orders.length)
  // console.log("orders = "+JSON.stringify(orders))
  
  return (
    <>
  {
     orders.length == 0 ?
      <View style={styles2.container}>
          <Ionicons name="cart" size={200} style={styles2.image2}/>
          <Text style={styles2.text}>No Item In Cart.. !</Text>
      </View>
      :
      <>
   
      <ScrollView>
         <View style={{marginHorizontal:10}}>
        <Text style={{fontSize:20,fontWeight:"bold"}}>Past Orders</Text>
        </View>
       {orders.map((order) => {
         let details = JSON.parse(order.details);
         let totalAmount = details.reduce((acc,curr)=> acc==0 ? Math.floor(curr.price*curr.qty) : acc+Math.floor(curr.price*curr.qty) ,0);
       return  <View key={order.recid} style={{justifyContent:"center",flexDirection:"row",marginVertical:6}}>
            <Card style={{width:"90%",padding:10}}>
                <View style={{flexDirection:"row",justifyContent:"space-between"}}>
                    <View>
                        <Text style={{fontWeight:"bold",...styles2.title}}>Order Id</Text>
                        <Text style={{fontWeight:"bold",...styles2.title}}>Order Date</Text>
                        <Text style={{fontWeight:"bold",...styles2.title}}>Order Time</Text>
                        <Text style={styles2.title2}>Order Total</Text>
                    </View>
                    <View>
                        <Text style={{...styles2.title,fontWeight:"bold"}}>{order.orderid}</Text>
                        <Text style={{...styles2.title}}>{format(new Date(order.date+" "+(order.time).split(".")[0]),"dd-MMM-yyyy")}</Text>
                        <Text style={{...styles2.title}}>{format(new Date(order.date+" "+(order.time).split(".")[0]), "hh:mm a")}</Text>
                        <Text style={{...styles2.title2}}>₹ {totalAmount}</Text>
                    </View>
                </View>
                <View>
                    <Text style={{borderBottomWidth:1,borderBottomColor:"gray"}}></Text>
                    <TouchableOpacity 
                      style={{marginTop:6}}
                      onPress={()=>navigation.navigate("main",{screen:"My Order Details", params: {orders: order,}})}
                      >
                    <Text style={{textAlign:"center", fontSize:15,color:"blue"}}>View Details</Text>
                    </TouchableOpacity>
                </View>
            </Card>
        </View>

        })
       }


{/* to pick */}
    {/* <View style={{marginHorizontal:10}}>
       <Text style={{fontSize:20,fontWeight:"bold"}}>Items Ordered</Text>
    </View> */}
    {/* <View style={styles2.outer}>
        
        {orders.map((order) => {
  const details = JSON.parse(order.details);

  return (
    <Card key={order.recid} style={{ margin: 10 }}>
      <Card.Content>
        <Text>Order ID: {order.recid}</Text>
        <Text>Date: {order.date}</Text>
        <Text>Time: {order.time}</Text>

        {details.map((product) => (
          <View key={product.id} style={styles2.inner}>
            <Image
              source={{ uri: product.image }}
              style={styles2.image}
            />
            <View style={styles2.textArea}>
              <Text>{product.name}</Text>
            </View>
          </View>
        ))}
      </Card.Content>
    </Card>
  );
})}
      
    </View> */}
     </ScrollView>
    </>
    }
    </>
  )
}

export default MyOrder

const styles2 = StyleSheet.create({
   outer:{
     flex:1,
     justifyContent:"center",
     alignContent:"center",
     marginVertical:10
   },
   inner:{
     flex:1,
     flexDirection:"row",
     justifyContent:"center",
     marginVertical:4,
     marginHorizontal:6,
     minHeight:70,
     flexWrap:"wrap",
     borderBottomWidth:2,
     padding:4,
     borderBottomColor:"gray"
   },
   image:{
    height:100,
    width:"40%"
   },
   textArea:{
    marginLeft:10,
    width:"55%",
   },
  itemText:{
    fontSize:14,
    color:"gray"
  },
  priceText:{
    fontSize:12,
    fontWeight:"bold",
    margin:"auto"
  },
  description:{
    fontSize:12,
    color:"gray"
  },
  billingOuter:{
    borderWidth:3,
    marginHorizontal:10,
    flex:2,
    minHeight:100,
    marginVertical:50,
    width:"90%",
  },
  title:{
    fontSize:14,
  },
  title2:{
    fontSize:18,
    fontWeight:"bold"
  },
    container:{
     flex:1,
     alignItems:"center",
     justifyContent:"center"
  },
  text:{
    color:"rgba(126, 118, 126, 0.93)",
    fontSize:20, 
    textAlign:"center"
  },
  image2:{
    opacity:0.1,
    marginRight:20
  }
})
