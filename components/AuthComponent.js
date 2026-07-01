import {Text, View} from 'react-native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import Login from '../screens/Login';
import SignUp from '../screens/SignUp'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

const Stack = createNativeStackNavigator();
const Bottom = createBottomTabNavigator()

const AuthStack = () =>{

    return (
        <Stack.Navigator screenOptions={{headerStyle:{backgroundColor:"red"}}}>
        <Stack.Screen name="Login" component={Login} options={{title:""}}/>
        <Stack.Screen name="SignUp" component={SignUp} options={{title:""}}/>
        </Stack.Navigator>
    )
 
}

const AuthComponent = () => {
  return (
     <Bottom.Navigator
      screenOptions={{
        headerShown:false,
         tabBarStyle:{
                backgroundColor:"red",
            }
      }} >
      <Bottom.Screen name="authStack" component={AuthStack} options={{title:"", tabBarIcon: () => null,}}/>
     </Bottom.Navigator>
  )
}

export default AuthComponent
