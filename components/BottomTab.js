import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Stack, { CartNavigator } from "./Stack";
import Drawer from "./Drawer";
import BottomTabIcon from "./BottomTabIcon";
import Cart from "../screens/Cart";

const Bottom = createBottomTabNavigator();

function BottomTab(){
    return (
        <Bottom.Navigator 
          screenOptions={{ 
            headerShown:false,
            tabBarStyle:{
                backgroundColor:"red",
            },
            unmountOnBlur: true,
            tabBarActiveTintColor:"white"
          }}
        >
            <Bottom.Screen
              name="main" 
              component={Stack}
               options={{
                tabBarIcon:({focused})=>(
                    <BottomTabIcon iconname={focused? "home":"home-outline"} focused={focused}/>
                )
               }}
             />
            <Bottom.Screen
             name="All Products" 
             component={Drawer}
             options={{
                tabBarIcon:({focused})=>(
                    <BottomTabIcon iconname={focused? "grid" : "grid-outline"} focused={focused}/>
                )
             }}
             listeners={({ navigation }) => ({
                tabPress: (e) => {
                    e.preventDefault()
                  navigation.navigate("All Products", {
                    screen: "Products",
                  });
                },
             })}
             />
             <Bottom.Screen
             name="My Cart" 
             component={CartNavigator}
             options={{
                tabBarIcon:({focused})=>(
                    <BottomTabIcon iconname={focused? "cart" :"cart-outline"} focused={focused}/>
                )
             }}
            listeners={({ navigation }) => ({
                tabPress: (e) => {
                  navigation.navigate("My Cart", {
                    screen: "Cart",
                  });
                },
             })}
             />
        </Bottom.Navigator>
    )
}

export default BottomTab