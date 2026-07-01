import { StyleSheet } from 'react-native';
import {Text, View, Dimensions, FlatList, Image, ActivityIndicator, Pressable} from 'react-native'
import Carousel from 'react-native-reanimated-carousel';
import {useEffect, useState} from 'react'
import  ProductsUtils  from '../utils/ProductsUtils';
import ProductView from '../components/ProductView';

const Home = ({navigation}) => {
   const [productData,setProductData]  = useState([]);
   const [productImage,setProductImage]  = useState([]);
  
   useEffect(()=>{
        let mounted = true;
       const getProducts = async () => {
          const products =  await ProductsUtils();
          if(mounted)
          {
            let image = (products.data).reduce((acc,current)=>{return [...acc,current.image]},[])
            setProductImage(image);
            setProductData(products.data)
          }
        };
  
        getProducts();
     
  
      return ()=>{
        mounted = false
        setProductImage([]);
      }
    },[]);


 const { width } = Dimensions.get('window');
  return (
    <>
    <View style={styles.crouselcontainer}>
      {
        productImage.length == 0 ?
        <ActivityIndicator size="large" color="blue"/>
        :
       <Carousel
              width={width-10}
              height={250}
              autoPlay
              data={productImage}
              scrollAnimationDuration={1000}
              renderItem={({ item }) => (
                <Image
                  source={{ uri: item }}
                  style={{
                    width: '100%',
                    height: '100%',
                  }}
                />
              )}
            />
      }
      
    </View>
    {
     productImage.length == 0 ?
        <ActivityIndicator size="large" color="blue"/>
        :
      <>
      <View style={{width:"100%",flex:1,height:100,overflow:"hidden"}}>
        <FlatList
          horizontal
          data={productData}
          keyExtractor={
            (item, index)=>{return (`${item.id}-${index}`).toString()}
          }
          renderItem={
            ({item})=>
              <View style={{marginRight:-160}}>
              <ProductView showButton={true} item={item}/>
              </View>
          }
        />
    
      </View>
      <View>
          <Pressable
            style={{
              backgroundColor: 'rgba(79, 82, 251, 0.93)',
              padding: 12,
              borderRadius: 8,
              margin: 10,
            }}
            onPress={()=>navigation.navigate("All Products",{screen:"Products"})}
          >
            <Text style={{ color: 'white', textAlign: 'center' }}>
              View All
            </Text>
        </Pressable>
      </View>
      </>
      }
   </> 
  )
}

export default Home

const styles = StyleSheet.create({
  crouselcontainer:{  
    flex: 1,
    alignItems: 'center',
    marginTop: 10,marginHorizontal:10
  }
})