
import { getOrders } from '../utils/Cart'
import { useEffect, useState } from 'react'
import {StyleSheet, Text, View, Image, ScrollView, TextInput, TouchableOpacity} from 'react-native'
import Ionicons from '@expo/vector-icons/Ionicons'
import { Card } from 'react-native-paper'
import { format } from "date-fns";


const MyOrderDetails = ({route}) => {
 const orders = route.params.orders;

 let totalAmount = JSON.parse(orders.details).reduce((acc,curr)=> acc==0 ? Math.floor(curr.price*curr.qty) : acc+Math.floor(curr.price*curr.qty) ,0);

  return (
    <>
  {
     Object.keys(orders).length == 0 ?
      <View style={styles2.container}>
          <Ionicons name="cart" size={200} style={styles2.image2}/>
          <Text style={styles2.text}>No Item In Cart.. !</Text>
      </View>
      :
      <>
   
      <ScrollView>
        <View style={{marginHorizontal:10}}>
          <Text style={{fontSize:20,fontWeight:"bold"}}>Billing Details</Text>
        </View>
        <View style={{marginVertical:10,marginHorizontal:10}}>
            <Card style={{height:210}}>
            <Card.Content>

                <View style={styles2.row}>
                  <Text style={styles2.label}>Order Id</Text>
                  <Text style={styles2.value}>#{orders.orderid}</Text>
                </View>

                 <View style={styles2.row}>
                  <Text style={styles2.label}>Order Date</Text>
                  <Text style={styles2.value}>{format(new Date(orders.date+" "+orders.time),'dd-MMM-yyyy')}</Text>
                </View>

                 <View style={styles2.row}>
                  <Text style={styles2.label}>Order Time</Text>
                  <Text style={styles2.value}>{format(new Date(orders.date+" "+orders.time),'hh:mm a')}</Text>
                </View>

                <View style={styles2.row}>
                  <Text style={styles2.label}>Items</Text>
                  <Text style={styles2.value}>₹ {totalAmount}</Text>
                </View>

                <View style={styles2.row}>
                  <Text style={styles2.label}>Delivery</Text>
                  <Text style={styles2.value}>₹ 100</Text>
                </View>

                <View style={styles2.row}>
                  <Text style={styles2.label}>Market Fee</Text>
                  <Text style={styles2.value}>₹ 5</Text>
                </View>

                <View style={styles2.row}>
                  <Text style={styles2.totalLabel}>Order Total</Text>
                  <Text style={styles2.totalValue}>₹ {totalAmount + 105}</Text>
                </View>

              </Card.Content>
        </Card>
        </View>
            {/*Billing Section  */}
        <View style={{marginHorizontal:10}}>
          <Text style={{fontSize:20,fontWeight:"bold"}}>Items Ordered</Text>
        </View>
        <View style={styles2.outer}>
            <Card style={{ margin: 10 }}>
                <Card.Content>

                    {JSON.parse(orders.details).map((product) => (
                    <View key={product.id} style={styles2.inner}>
                        <Image
                        source={{ uri: product.image }}
                        style={styles2.image}
                        />
                        <View style={styles2.textArea}>
                          <Text style={styles2.itemText}>{product.name}</Text>
                          <Text style={styles2.description}>Description : {product.description.slice(0,30)+"..."}</Text>
                          <Text style={styles2.priceText}> Price :  ₹ {product.price}  X  Qty : {product.qty} </Text>
                          <Text style={styles2.priceText}>=  ₹ {Math.floor(product.price*product.qty)}</Text>
                        </View>
                    </View>
                    ))}
                </Card.Content>
            </Card>
          </View>
     </ScrollView>
    </>
    }
    </>
  )
}

export default MyOrderDetails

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
  },
  row: {
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "flex-start",
  marginVertical: 3,
},

label: {
  width: "35%",
  fontSize: 14,
  fontWeight: "bold",
},

value: {
  width: "60%",
  fontSize: 14,
  textAlign: "right",
},

totalLabel: {
  width: "35%",
  fontSize: 18,
  fontWeight: "bold",
},

totalValue: {
  width: "60%",
  fontSize: 18,
  fontWeight: "bold",
  textAlign: "right",
},
})
