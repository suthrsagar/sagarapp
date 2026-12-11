import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import Dashboard from '../screens/Dashboard/Dashboard';
import Menu from '../screens/Menu/menu';
import Product from '../screens/Products/product';
import Customer from '../screens/Customers/customer';
import Billing from '../screens/Billing/billing';
import Hedder from '../Componets/hedder';
import Icon from 'react-native-vector-icons/Ionicons';
import Login from '../../src/screens/auth/login';
import Well from '../screens/auth/Wellcome';
const Tab = createBottomTabNavigator();

const Main = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        header: () => <Hedder />,
        tabBarStyle: {
          backgroundColor: 'white',
          borderTopWidth: 0,
          height: 80,
          paddingBottom: 5,
          paddingTop: 15,
          justifyContent: 'center',
          alignItems: 'center',
        },
        tabBarItemStyle: {
          justifyContent: 'center',
          alignItems: 'center',
        },
        tabBarActiveTintColor: '#e44848',
        tabBarInactiveTintColor: '#686161',
      }}
    >
      <Tab.Screen
        name="Home"
        component={Dashboard}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="home" size={size} color={color} />
          ),
        }}
      />
      
      <Tab.Screen
        name="Product"
        component={Product}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="cube" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Customer"
        component={Customer}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="people" size={size} color={color} />
          ),
        }}
      />

      <Tab.Screen
        name="Billing"
        component={Billing}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="receipt" size={size} color={color} />
          ),
        }}
      />

      <Tab.Screen
        name="Menu"
        component={Menu}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="menu" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default Main;
