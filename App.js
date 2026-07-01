import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import BottomTab from './components/BottomTab'
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { store } from './store/Store';
import AuthComponent from './components/AuthComponent'
import { createUserTable, getDatabase } from './appbackend/User';
import { useEffect } from 'react';
import * as SecureStore from 'expo-secure-store'
import { useSelector,useDispatch } from 'react-redux';
import { loggedIn } from './slices/AuthSlice';
import { createOrdertable, dropTable } from './utils/Cart';

function MainApp() {
  const dispatch = useDispatch()
  let user = useSelector(state => state.auth.isLogged);
  useEffect(()=>{
(async()=>{ 
  const localUser = await SecureStore.getItemAsync("user");
   if(user===false && localUser != null)
   {
     dispatch(loggedIn())
   }
})()
  },[])
 
  return (
    <NavigationContainer>
      {user ? <BottomTab /> : <AuthComponent />}
    </NavigationContainer>
  );
}

export default function App() {
 
  useEffect(()=>{
     createUserTable();
     createOrdertable();

  },[]);
  return (
    <Provider store={store}>
    <SafeAreaProvider style={{flex:1}}>
      <StatusBar style='dark' backgroundColor='white'/>
        <MainApp/>
      </SafeAreaProvider>
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
