import * as SecureStore from 'expo-secure-store'

import { loggedOut } from '../slices/AuthSlice';
import { Alert } from 'react-native';

export async function logout(dispatch){
    console.log("jhello")
    await SecureStore.deleteItemAsync("user")
      dispatch(loggedOut());
       Alert.alert(
        "Success",
        "LoggedOut Successfully",
        [{
        text: "Ok",
        onPress: () => console.log("ok"),
    }]) 

}