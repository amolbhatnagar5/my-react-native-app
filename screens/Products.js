import {FlatList, StyleSheet, Text, View, ActivityIndicator} from 'react-native';
import  ProductsUtils  from '../utils/ProductsUtils';
import { useEffect, useState , useCallback} from 'react';
import ProductView  from '../components/ProductView';


const Products = () => {
  const [productData,setProductData]  = useState([]);
  const [nextPageUrl, setNextPageUrl] = useState("");
  const renderItem =   useCallback(
    ({ item }) => <ProductView item={item} />,
    []
  );
  const getNextProducts = async() => {

      const products = nextPageUrl ? await ProductsUtils(nextPageUrl) : await ProductsUtils();
      setNextPageUrl(products.next_page_url);
      let pro = products.data;
      setProductData((prev)=>
       [...prev,...pro]  
       );

  }

  useEffect(()=>{
    let mounted = true;
  
     const getProducts = async () => {
        const products =  await ProductsUtils();
        if(mounted)
        {
          setNextPageUrl(products.next_page_url)
          setProductData(products.data);
        }
      };

      getProducts();
    

    return ()=>{
      mounted = false
    }
  },[]);

  return (
    <View style={styles.container}>
      {
      productData.length == 0 ? 
      <ActivityIndicator size="large" color="#0000ff" animating={true} /> :
      
      <FlatList 
        onEndReached={getNextProducts}
        onEndReachedThreshold={0.5}
        numColumns={2}
        data={productData} 
        keyExtractor={(item, index)=>{return (`${item.id}-${index}`).toString()}} 
        renderItem={renderItem}
        />
      }
        
    </View>
  )
}

export default Products

const styles = StyleSheet.create({
   container:{
      backgroundColor:"rgba(248, 245, 248, 0.93)",
      flex:1,
      padding:10
   }
})
