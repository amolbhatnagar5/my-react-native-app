import {StyleSheet, Text, TextInput, TouchableOpacity, View, Alert, Image} from 'react-native'
import { Card } from 'react-native-paper'
import Button from '../components/Button'
import { getUser } from '../appbackend/User'
import { useState } from 'react'
import * as SecureStore from 'expo-secure-store'
import { useDispatch } from 'react-redux';
import { loggedIn } from '../slices/AuthSlice';


const Login = ({navigation}) => {
   const dispatch = useDispatch();

   const [user,setUser] = useState({
    username:"",
    password:""
   });

  const onHandleChange = (name,value) => {
      setUser(
        prev=> ({
            ...prev,
            [name]:value
        })
      )  
  } 

  const submitLoginHandler = async(name,pass) =>{
     if(name == "")
    {
      Alert.alert("","Please enter username ",[{text:"Ok"}])
      return
    }

    if(pass == "")
    {
      Alert.alert("","Please enter password",[{text:"Ok"}])
      return
    }

    const result = await getUser(name,pass);

    if(result == null)
    {
      Alert.alert("","Kindly enter valid credentials",[{text:"Ok"}])
      return
    }

    if (result) 
    {
        dispatch(loggedIn())
        await SecureStore.setItemAsync("user",result.username);

        Alert.alert(
          "Success",
          "LoggedIn successfully.",
          [
            {
              text: "Ok",
              onPress: () => console.log("ok"),
            },
          ]
        );

    }else{
      Alert.alert(
        "Fail",
        "Error while trying to login.",
        [
          {
            text: "Ok",
            onPress: () => console.log("OK Pressed"),
          },
        ]
      );
    }
     
  }
  return (
    <>
    <View style={{flexDirection:"row",justifyContent:"center",marginVertical:40}}>
        <Image source={require("../assets/header.png")} style={{height:80,width:"30%"}}/>
     </View>
    <View style={styles.container}> 
       
       <Card style={styles.cardBox}>
          <View>
             <Text style={styles.title}>Login</Text>
          </View>
          <View style={{marginTop:20}}></View>

          <View>
              <Text style={{color:"gray",fontWeight:"bold"}}>UserName</Text>
              <TextInput 
              placeholder="Enter Your Username" 
              keyboardType="default" 
              style={styles.input}
              onChangeText={(text)=>{
                onHandleChange("username",text)
              }}
              />
          </View>
          <View style={{marginTop:20}}></View>
          <View>
              <Text style={{color:"gray",fontWeight:"bold"}}>Password</Text>
              <TextInput 
              placeholder="Enter Your Password" 
              keyboardType="default" 
              style={styles.input}
              onChangeText={(text)=>{
                onHandleChange("password",text)
              }}
              />
          </View>

          <View style={{marginTop:20}}></View>

          <View style={styles.buttonContainer}>
            <Button 
            btn={{
              title:"Login",
              action:()=>submitLoginHandler(user.username,user.password),
              bgcolor:"rgba(37, 4, 222, 0.93)"
            }}
           />
           <View style={{width:10}}></View>
          <Button 
           btn={{
              title:"Signup",
              action:()=>navigation.replace("SignUp"),
              bgcolor:"rgba(37, 4, 222, 0.93)"
            }}
           />
         </View>
        </Card>
    </View>
    </>
  )
}

export default Login

const styles = StyleSheet.create({
    input:{
      borderBottomWidth:2,
      borderRadius:5
    },
    text:{
      color:"white",
      fontSize:18,
      textAlign:"center"
    },
    button:{
      backgroundColor:"rgba(8, 119, 255, 0.93)",
      width:"50%",
    },
    cardBox:{
     width:"100%",
     padding:20
    },
    container:{
      width:"80%",
      flexDirection:"row",
      justifyContent:"center",
      marginHorizontal:38
    },
    buttonContainer:{
      flexDirection:"row",
      height:40,
      justifyContent:"center",
      width:"100%"
    },
    title:{
      fontSize:20,
      color:"gray",
      textAlign:"center",
      fontWeight:"bold"
    }
})
