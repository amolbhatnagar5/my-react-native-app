import { useState,useEffect,memo } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity} from 'react-native'
import { Card } from 'react-native-paper';
import Ionicons from '@expo/vector-icons/Ionicons'
import AddToCartButton from './AddToCartButton';

let containerHeight ;
function ProductView({item,showButton}){
   
    
    return (
    <Card style={{...styles.container,height:showButton ? 250 : 260}}>
        
        <Image source={{uri:item.image}} style={styles.image}/>
        <Card.Content>
            <Text style={styles.name}>{item.name}</Text>            
            <Text style={styles.pricetitle}>Price : ₹ {item.price}</Text> 
        </Card.Content>
        
        <Text style={styles.description}>Description : {(item.description).length >35 ? (item.description).slice(0,40)+"...." : item.description}</Text>
     
        {showButton ? "" : <AddToCartButton item={item} />}
     
    </Card>
    )
}

export default ProductView;

const styles = StyleSheet.create({
    container:{
        width:"47%",
        marginHorizontal:5,
        marginVertical:10,
        borderRadius:7,
        padding:10,
    },
    image:{
       height:100,
       width:"100%"
    },
    name:{
       textAlign:"center",
       fontWeight:"bold",
       marginTop:5,
    },
    pricetitle:{
        fontWeight:"700",
        fontSize:13,
        textAlign:"center",
        marginTop:4,
        color:"rgba(122, 122, 122, 0.93)"
    },
    description:{
        color:"gray",
        fontSize:12,
        width:"100%",
        marginTop:5,
        minHeight:30
    }
})