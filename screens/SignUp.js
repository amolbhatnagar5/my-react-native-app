import {Alert, StyleSheet, Text, TextInput, TouchableOpacity, View, Image} from 'react-native'
import { Card } from 'react-native-paper'
import Button from '../components/Button'
import { useState } from 'react'
import { saveUser } from '../appbackend/User'


const SignUp = ({navigation}) => {
  const [formData, setFormData] = useState({
    name:"",
    mobile:"",
    username:"",
    password:""
  });

  const onChange = (key, value) =>{
        setFormData(
          prev=> ({
            ...prev,
            [key]:value
          })
        )
  }

  const onSubmit = async() =>{
    if(formData.mobile.length > 10 || formData.mobile.length < 10)
    {
      Alert.alert("","Mobile number must be 10 digit",[{text:"Ok"}])
      return
    }

    if(formData.password.length < 4)
    {
      Alert.alert("","Mobile number must be 10 digit",[{text:"Ok"}])
      return
    }

    if(formData.password == "" || formData.name == "" || formData.mobile == "" || formData.username == "")
    {
      Alert.alert("","Please fill all details",[{text:"Ok"}])
      return
    }

    const result  =  await saveUser(formData)
    if(result == "success")
    {
      
      Alert.alert(
        "Success",
        "User registered successfully.",
        [
          {
            text: "Click here to login",
            onPress: () => navigation.navigate("Login"),
          },
        ]
      );
    }else{
        Alert.alert(
        "Fail",
        "Error while registering user.",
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
    <View style={{flexDirection:"row",justifyContent:"center",marginVertical:10}}>
      <Image source={require("../assets/header.png")} style={{height:80,width:"30%"}}/>
    </View>
    <View style={styles.container}> 
       <Card style={styles.cardBox}>
          <View style={{}}>
             <Text style={styles.title}>Signup</Text>
          </View>
          <View style={{marginTop:20}}></View>

          <View>
              <Text style={{color:"gray",fontWeight:"bold"}}>Full Name</Text>
              <TextInput 
               placeholder="Enter Your Name" 
               keyboardType="default" 
               style={styles.input}
               onChangeText={(text)=>{onChange("name",text)}}
               />
          </View>

          <View style={{marginTop:20}}></View>

          <View>
              <Text style={{color:"gray",fontWeight:"bold"}}>Mobile</Text>
              <TextInput
               placeholder="Enter Your Mobile"
               keyboardType="numeric" 
               style={styles.input}
               onChangeText={(text)=>{onChange("mobile",text)}}
               maxLength={10}
               minLength={10}
              />
          </View>

          <View style={{marginTop:20}}></View>
          
          <View>
              <Text style={{color:"gray",fontWeight:"bold"}}>User Name</Text>
              <TextInput
                placeholder="Enter Your Username" 
                keyboardType="default" 
                style={styles.input}
                onChangeText={(text)=>{onChange("username",text)}}
              />
          </View>
          <View style={{marginTop:20}}></View>
          <View>
              <Text style={{color:"gray",fontWeight:"bold"}}>Password</Text>
              <TextInput 
                placeholder="Enter Your Password" 
                keyboardType="default" 
                style={styles.input}
                onChangeText={(text)=>{onChange("password",text)}}
              />
          </View>

          <View style={{marginTop:20}}></View>

          <View style={styles.buttonContainer}>
           
           <Button 
           btn={{
              title:"Signup",
              action:onSubmit,
              bgcolor:"rgba(37, 4, 222, 0.93)"
            }}
           />
           <View style={{width:10}}></View>
           <Button 
            btn={{
              title:"Login",
              action:()=>navigation.replace("Login"),
              bgcolor:"rgba(37, 4, 222, 0.93)"
            }}
           />
         </View>
        </Card>
    </View>
    </>
  )
}

export default SignUp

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
