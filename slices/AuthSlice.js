import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    isLogged:false
}

const AuthSlice = createSlice({
    name:"auth",
    initialState,
    reducers:{
        loggedIn:(state, action)=>{
              state.isLogged = true
        },
        loggedOut:(state, action)=>{
              state.isLogged = false
        }
    }
})

export const {loggedIn, loggedOut} = AuthSlice.actions;
export default AuthSlice.reducer;