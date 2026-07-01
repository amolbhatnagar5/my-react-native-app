import {StyleSheet, Text, View, Image, ScrollView, TextInput, TouchableOpacity} from 'react-native'
import Ionicons from '@expo/vector-icons/Ionicons'
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux'; 
import { Card } from 'react-native-paper';
import { insertOrder } from '../utils/Cart';



const Cart = ({navigation}) => {
  const cartItems = useSelector(state=>state.addtocart.cartItems);
  const totalAmount = useSelector(state=>state.addtocart.totalAmount);

  return (
    <>
  {
     cartItems.length == 0 ?
      <View style={styles2.container}>
          <Ionicons name="cart" size={200} style={styles2.image2}/>
          <Text style={styles2.text}>No Item In Cart.. !</Text>
      </View>
      :
      <>
      {/*Billing Section  */}
      <ScrollView>
      <View>
        <TouchableOpacity 
          onPress={
           async ()=>{
              navigation.navigate("main",{screen:"Order Placed"})
              await insertOrder(JSON.stringify(cartItems))
            }
          } 
          style={{
            backgroundColor:"rgba(15, 107, 245, 0.93)",
            padding:10,
            borderRadius:10,
            alignItems:"center",
            marginHorizontal:10,
            marginVertical:10
          }
        }>
              <Text style={{color:"white"}}>Place Order</Text>
        </TouchableOpacity>
      </View>
     <View style={{marginHorizontal:10}}>
       <Text style={{fontSize:20,fontWeight:"bold"}}>Billing Details</Text>
    </View>
    <View style={{marginVertical:3,marginHorizontal:10}}>
     <Card style={{height:115}}>
      <Card.Content style={{flex:1,flexDirection:"row"}}>
           <View style={{height:100,width:"40%"}}>
              <Text style={styles2.title}>Items:</Text>
              <Text style={styles2.title}>Delivery:</Text>
              <Text style={styles2.title}>Market Fee</Text>
              <Text style={styles2.title2}>Order Total:</Text>
           </View>
           <View  style={{height:100,width:"30%"}}>
           </View>
           <View  style={{height:100,width:"30%"}}>
              <Text style={styles2.title}> ₹ {totalAmount}</Text>
              <Text style={styles2.title}> ₹ 100</Text>
              <Text style={styles2.title}> ₹ 5</Text>
              <Text style={styles2.title2}> ₹ {totalAmount+100+5}</Text>
           </View>
      </Card.Content>
    </Card>
    </View>
     {/*Billing Section  */}

    <View style={{marginHorizontal:10}}>
       <Text style={{fontSize:20,fontWeight:"bold"}}>Items Ordered</Text>
    </View>
    <View style={styles2.outer}>
        
         <Card  style={{marginHorizontal:10,height:"100%",marginVertical:10}}>
           {/* Prodcuts View */}
          {cartItems.map((value)=>
        
              <View key={value.id} style={styles2.inner}>
                  <Image source={{uri:value.image}} style={styles2.image}/>
                  <View style={styles2.textArea}>
                    <Text style={styles2.itemText}>{value.name}</Text>
                    <Text style={styles2.description}>Description : {value.description.slice(0,30)+"..."}</Text>
                    <Text style={styles2.priceText}> Price :  ₹ {value.price}  X  Qty : {value.qty} </Text>
                    <Text style={styles2.priceText}>=  ₹ {Math.floor(value.price*value.qty)}</Text>
                  </View>
              </View>
          
          )}
       </Card>
      
    </View>
     </ScrollView>
    </>
    }
    </>
  )
}

export default Cart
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
    fontSize:14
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

// const styles = StyleSheet.create({
//   container:{
//      flex:1,
//      alignItems:"center",
//      justifyContent:"center"
//   },
//   text:{
//     color:"rgba(126, 118, 126, 0.93)",
//     fontSize:20, 
//     textAlign:"center"
//   },
//   image:{
//     opacity:0.1,
//     marginRight:20
//   },
//   itemImage:{
//     height:60,
//     width:"20%"
//   },
//   itemOuterContainer:{
//     flex:1,
//     alignContent:"center",
//     justifyContent:"center",
//      width:"100%",
//      marginVertical:1,
//      padding:4,
//      borderRadius:4,
//      marginVertical:2,
//   },
//   itemInnerItem:{
//     flexDirection:"row",
//     paddingHorizontal:10,
//   },
 
// })
