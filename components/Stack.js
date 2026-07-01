import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Home from "../screens/Home";
import Products from "../screens/Products";
import Cart from "../screens/Cart";
import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, TouchableOpacity,Text, Alert } from "react-native";
import OrderSuccess from "../screens/OrderSuccess";
import Button from "./Button";
import { useDispatch } from 'react-redux';
import {logout} from '../utils/LoginLogout'
import MyOrderDetails from "../screens/MyOrderDetails";


const StackTab = createNativeStackNavigator();
function Stack()
{ 
  const dispatch = useDispatch();
  return (
    <StackTab.Navigator screenOptions={{
      headerStyle:{
        backgroundColor:"red",
      },
      headerTintColor:"white"
    }}>
        <StackTab.Screen
           name="Home" 
           component={Home} 
           options={({navigation})=>({
              headerRight:()=>(
                <>
                <Pressable 
                  onPress={async()=>{
                    await logout(dispatch)
                  }}
                >
                 <Ionicons name="log-out-outline" size={20} style={{marginRight:12,color:"white"}}/>
                 <Text style={{fontWeight:"bold",color:"white",fontSize:8}}>Logout</Text>
                </Pressable>
                </>
              )
           })}
        />
        <StackTab.Screen name="Product" component={Products}/>
        <StackTab.Screen name="Cart" component={Cart}/>
        <StackTab.Screen name="Order Placed" component={OrderSuccess}/>
        <StackTab.Screen 
        name="My Order Details" 
        component={MyOrderDetails}
        options={
          ({navigation})=>({
              headerRight:()=>(
               <TouchableOpacity onPress={()=>{navigation.navigate("All Products",{screen:"My orders"})}}>
                  <Ionicons name="arrow-back-outline" size={25} style={{color:"white"}}/>
               </TouchableOpacity>
              ),
              headerBackVisible:false
          })
        }
        />
    </StackTab.Navigator>
  )
}

export function CartNavigator() {
  return (
    <StackTab.Navigator screenOptions={{
      headerStyle:{
        backgroundColor:"red",
      },
      headerTintColor:"white"
    }}>
      <StackTab.Screen
        name="Cart"
        component={Cart}
        options={(({navigation})=>({
          title: "My Cart",
          headerRight:()=>
            <TouchableOpacity onPress={()=>navigation.navigate("main",{screen:"Home"})}>
            <Ionicons name="arrow-back-outline" style={{color:"white"}} size={20}/>
            </TouchableOpacity>
        }))}
      />
    </StackTab.Navigator>
  );
}

export default Stack