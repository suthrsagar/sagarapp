import { configureStore } from "@reduxjs/toolkit";
import UserReducer from '../slice/UserSlice.js'
import ProductReducer from '../slice/Productslice.js'
import CustomerReducer from '../slice/Custumerslice.js'
const mystore = configureStore({
    reducer: {
        users: UserReducer,
        Products:ProductReducer,
        Custumers:CustomerReducer,


    }
});
export default mystore;