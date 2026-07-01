import {
  DrawerContentScrollView,
  DrawerItemList,
} from '@react-navigation/drawer';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import * as SecureStore from 'expo-secure-store'
import { useEffect,useState } from 'react';
import { Card } from 'react-native-paper';
import { useDispatch } from 'react-redux';
import { logout } from '../utils/LoginLogout';


function CustomDrawer(props) {
  const dispatch = useDispatch();
  const [user,setUser] = useState("");
  async function logOut()
  {
    await logout(dispatch)
  }

  useEffect(()=>{
    (async()=>{
      let  user = await SecureStore.getItemAsync("user");
      setUser(user)
    })()
  },[])

  return (
    <DrawerContentScrollView {...props}>
      {/* Login/Profile Section */}
      <TouchableOpacity style={styles.header}>
        <View style={styles.iconContainer}>
          <Ionicons name="person" size={40} color="#fff" />
        </View>

        <View style={{ marginLeft: 12 }}>
          <Text style={styles.name}>Hello,</Text>
          <Text style={styles.subText}>{user}</Text>
        </View>
      </TouchableOpacity>

      {/* Drawer Items */}
      <DrawerItemList {...props} />

       <TouchableOpacity style={styles.header} onPress={logOut}>
         <View style={{ marginLeft:30 }}>
          <Ionicons name="log-out" size={40} style={{marginLeft:12}} />
          </View>
          <View style={{ marginLeft:6 }}>
            <Text style={styles.subText}>Logout </Text>
          </View>
      </TouchableOpacity>
    </DrawerContentScrollView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#1976D2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  name: {
    color: '#0b0b0b',
    fontSize: 18,
    fontWeight: 'bold',
  },
  subText: {
    color: '#090909',
    marginTop: 2,
  },
});

export default CustomDrawer;