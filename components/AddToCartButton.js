import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Pressable} from 'react-native'
import Ionicons from '@expo/vector-icons/Ionicons'
import { productData, setProductData } from '../screens/Cart';
import AddToCart, {addProductToCart, removeProductFromCart, setProductCount} from '../slices/AddToCart'
import { useDispatch, useSelector } from 'react-redux';



const AddToCartButton = ({item}) => {
//   const [productCount,setProductCount] = useState(0);
  const cartItems = useSelector(
  state => state.addtocart.cartItems
);

const cartItem = cartItems.find(
  p => p.id === item.id
);

const productCount = cartItem ? cartItem.qty : 0;
  const dispatch = useDispatch();



  return (
    <>
    {
    productCount == 0 ?
    <TouchableOpacity 
        style={styles.buttonbackground}
        onPress={
        ()=>{
            dispatch(setProductCount(+1))
            dispatch(addProductToCart(item))
        }
        }
    >
        <Text style={{ textAlign: 'center', fontWeight: 'bold' }}>
        Add To Cart
        </Text>
    </TouchableOpacity>

    :

     <View
        style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            ...styles.buttonbackground
        }}
        >
        <TouchableOpacity onPress={()=>{
           dispatch(setProductCount(-1))
            dispatch(removeProductFromCart(item))
        }}
        >    
           <Ionicons 
            name={productCount==1 ? "cart" : "remove"} 
            size={18}
            />
        </TouchableOpacity>
        <Text style={{ marginHorizontal: 10 }}>
            {productCount}
        </Text>
        <TouchableOpacity onPress={()=>{
            dispatch(setProductCount(+1))
            dispatch(addProductToCart(item))
        }}> 
          <Ionicons name="add" size={18} />
        </TouchableOpacity> 
      </View>
     }
     </>
  )
}

export default AddToCartButton

const styles = StyleSheet.create({
    buttonbackground:{
        backgroundColor:"rgba(251, 230, 4, 0.93)",
        borderRadius:10,
        padding:4,
        marginVertical:6,
    }
})