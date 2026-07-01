import axios from "axios";

const ProductsUtils = async (url = "https://jsonfakery.com/products/paginated") => {

  try {
    const response = await axios.get(url);
    return response.data;
  } catch (error) {
    console.log(error);
    return [];
  }
};

export function logout(){
  
}

export default ProductsUtils;


