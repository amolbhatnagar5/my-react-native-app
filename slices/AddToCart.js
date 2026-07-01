import { createSlice } from "@reduxjs/toolkit";

const intitialState ={
   cartItems:[],
   totalAmount:0,
   productCount:0
};

const addToCart = createSlice({
     name:"addtocart",
     initialState:intitialState,
     reducers:{
        addProductToCart:(state, action)=>
        {
          const existingItem = state.cartItems.find(
                item => item.id === action.payload.id
            );

            if (existingItem) {
                existingItem.qty += 1;
               state.totalAmount+=Math.floor(1*existingItem.price)
            } else {
                state.cartItems.push({
                ...action.payload,
                qty: 1,
                });
                state.totalAmount+=Math.floor(1*action.payload.price)
            }
           
        },
        removeProductFromCart:(state,action)=>{
            const existingItem = state.cartItems.find(
                item => item.id === action.payload.id
            );

            if (!existingItem) return;

            if (existingItem.qty > 1) {
                existingItem.qty -= 1;
                state.totalAmount-=Math.floor(1*existingItem.price)
            } else {
                state.cartItems = state.cartItems.filter(
                item => item.id !== action.payload.id
                );
                state.totalAmount-=Math.floor(1*action.payload.price)
            }
            console.log("sjkdf = "+JSON.stringify(state.cartItems))
        },
        clearCart:(state, action)=>{
           state.productCount=0,
           state.cartItems=[],
           state.totalAmount=0
        },
        setProductCount:(state,action)=>{
           state.productCount +=action.payload
        }
     }
})

export const {addProductToCart, removeProductFromCart, clearCart, setProductCount} = addToCart.actions;

export default addToCart.reducer