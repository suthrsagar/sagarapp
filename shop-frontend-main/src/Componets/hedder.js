import { StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import Icon from 'react-native-vector-icons/Ionicons';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Base_url } from '../service/config.js';
import { useDispatch, useSelector } from "react-redux";
import { getuserdata } from '../screens/auth/userverfy.js'

const Hedder = () => {

  const user = useSelector(state => state.users.users); 

  return (
    <View style={styles.main}>

      <View style={styles.textBox}>

        <Text style={styles.wellcome}>
          Welcome {user?.OwerName}
        </Text>

        <Text style={styles.shop}>
          {user?.ShopName}
        </Text>

      </View>

      <Icon
        name="notifications"
        size={28}
        style={styles.icon}
      />

    </View>
  );
};

export default Hedder;

const styles = StyleSheet.create({
  main: {
    backgroundColor: '#e7574d',
    padding: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  textBox: {
  },

  wellcome: {
    fontSize: 18,
    color: '#505050',
    marginBottom: 4,
    top: 4,
    right: 15,
  },

  shop: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'black',
  },

  icon: {
    color: 'black',
    right: 12,
  },
});