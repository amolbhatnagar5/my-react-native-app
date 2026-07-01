import { configureStore } from "@reduxjs/toolkit";
import addToCart from "../slices/AddToCart";
import auth from "../slices/AuthSlice"

export const  store = configureStore({
    reducer:{
      auth:auth,
      addtocart:addToCart
    }
})