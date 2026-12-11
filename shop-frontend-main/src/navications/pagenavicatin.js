import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Main from './main';
import Login from '../screens/auth/login.js';
import Signin from '../screens/auth/sign.js'
import Auth from '../screens/auth/userverfy.js'
import Addproduct from '../screens/Products/addproduct.js'
import Hedder from '../Componets/hedder.js';
import allproducts from '../screens/Products/allproducts.js'
import ViewProduct from '../screens/Products/Viewproduct.js'
import Product from '../screens/Products/product.js'
import AddCustumer from '../screens/Customers/addcustumer.jsx'
import CreateBill from '../screens/Billing/CreateBill.js';
const Stack = createNativeStackNavigator();

const PageNavigation = () => {
  return (
    <Stack.Navigator >
      <Stack.Screen name="Auth" component={Auth} options={{
        headerShown: false
      }} />

      <Stack.Screen name="Main" component={Main} options={{
        headerShown: false
      }} />
      <Stack.Screen name="allproducts" component={allproducts} options={{
        headerShown: false
      }} />

      <Stack.Screen name="ViewProduct" component={ViewProduct} options={{
        headerShown: false
      }} />
      <Stack.Screen name="AddCustumer" component={AddCustumer} options={{
        headerShown: false
      }} />
      <Stack.Screen name="Product" component={Product} options={{
        headerShown: false
      }} />
      <Stack.Screen name="Login" component={Login} options={{
        headerShown: false
      }} />
      <Stack.Screen name="CreateBill" component={CreateBill} options={{
        headerShown: false
      }} />
      <Stack.Screen name="Signin" component={Signin} options={{
        headerShown: false
      }} />
      <Stack.Screen name="Addproduct" component={Addproduct}
        options={{
          headerShown: false
        }} />
    </Stack.Navigator>
  );
};

export default PageNavigation;