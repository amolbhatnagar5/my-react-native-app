import { createDrawerNavigator } from "@react-navigation/drawer";
import Products from "../screens/Products";
import Cart from "../screens/Cart";
import CustomDrawer from "./CustomDrawer";
import MyOrder from "../screens/MyOrder";
const DrawerTab = createDrawerNavigator();

export default function Drawer(){
  return (
    <DrawerTab.Navigator
     screenOptions={{
      headerStyle:{
        backgroundColor:"red",
        borderRadius:0
      },
      headerTintColor:"white",
      drawerStyle:{
        borderTopEndRadius:0,
        borderBottomRightRadius:0,
      },
     
     }}
     drawerContent={(props)=><CustomDrawer {...props}/>}
    >
       <DrawerTab.Screen name="My orders" component={MyOrder}/>
        <DrawerTab.Screen name="Products" component={Products}/>
        
    </DrawerTab.Navigator>
  )
}