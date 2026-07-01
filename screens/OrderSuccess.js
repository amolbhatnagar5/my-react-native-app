import {View, Text, Image} from 'react-native';
import { useDispatch } from 'react-redux';
import { clearCart } from '../slices/AddToCart';
import {useEffect} from 'react'
import Button from '../components/Button';
import { useSelector } from 'react-redux'; 
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';


const OrderSuccess = ({navigation}) => {
  const cartItems = useSelector(state=>state.addtocart.cartItems);
  const dispatch = useDispatch()

  const sharePdf = async () => {

    const rows = cartItems.map(value => `
    <tr>
      <td>
        <img
          src="${value.image}"
          style="width:50px;height:50px;vertical-align:middle;"
        />
        <br/>
        ${value.name}
      </td>
      <td>₹${value.price}</td>
      <td>${value.qty}</td>
      <td>₹${Math.floor(value.price * value.qty)}</td>
    </tr>
    `).join('');

    const grandTotal = cartItems.reduce(
      (sum, item) => sum + Math.floor(item.price * item.qty),
      0
    );
  
    const html = `
    <!DOCTYPE html>
    <html>
    <head>
    <meta charset="UTF-8">
    <style>
      body {
        font-family: Arial, sans-serif;
        padding: 20px;
      }
      table {
        width: 100%;
        border-collapse: collapse;
      }
      th, td {
        border: 1px solid #ddd;
        padding: 10px;
      }
    </style>
    </head>
    <body>
  
    <h1>INVOICE</h1>
  
    <table>
      <thead>
        <tr>
          <th>Product</th>
          <th>Price</th>
          <th>Qty</th>
          <th>Total</th>
        </tr>
      </thead>
  
      <tbody>
        ${rows}
      </tbody>
    </table>
  
    <h3 style="text-align:right">
      Grand Total: ₹${grandTotal}
    </h3>
  
    </body>
    </html>
    `;

    const { uri } = await Print.printToFileAsync({
      html,
    });

    console.log(uri);

  await Sharing.shareAsync(uri)

    console.log("file generated");

        dispatch(clearCart())
    navigation.navigate("Home")
  };


  return (
    <>
    <View style={{ alignItems: 'center', justifyContent: 'center', flex: 1 }}>
    <Image
      source={{
        uri: 'https://cdn-icons-png.flaticon.com/512/845/845646.png',
      }}
      style={{ width: 150, height: 150 }}
    />

    <Text
      style={{
        fontSize: 24,
        fontWeight: 'bold',
        marginTop: 20,
      }}
    >
      Order Placed Successfully!
    </Text>

    <View style={{flexDirection:"row",width:"40%",padding:10,justifyContent:"center",alignContent:"center"}}>
        <Button
          btn={{
            title: 'Save',
            bgcolor: 'rgba(40, 29, 254, 0.93)',
            width: '100%',
            action: sharePdf,
          }}
        />
        <View style={{width:"10%"}} />
        <Button
          btn={{
            title: 'Back To Home',
            bgcolor: 'rgba(40, 29, 254, 0.93)',
            width: '100%',
            action: ()=>
            {
              dispatch(clearCart())
              navigation.navigate("Home")
            },
          }}
        />
    </View>
</View>
</>
  )
}

export default OrderSuccess
