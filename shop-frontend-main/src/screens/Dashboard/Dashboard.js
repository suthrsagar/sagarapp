import {
  Button,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useEffect, useState, useCallback } from 'react';
import Icon from 'react-native-vector-icons/Ionicons';
import { TextBold, TextNormal } from '../../Componets/textComponents';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { Base_url } from '../../service/config.js'
import { useFocusEffect } from "@react-navigation/native";
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { getproduct } from '../../service/api/productapi.ts';
import { showCustomer } from '../../service/api/custumer.ts';
const Dashboard = () => {
  const [userdata, setuserdata] = useState('');
  const [email, setemail] = useState('');
  const [shop, setshop] = useState('');
  const [owner, setowner] = useState('');
  const [productshow, setproductshow] = useState([]);
  const navigation = useNavigation();
  const Customerdata = useSelector(state => state.Custumers.Custumers);

  const pendingPayment = (Customerdata || []).reduce((total, customer) => {
    return total + (customer?.purchaseHistory || []).reduce((sum, purchase) => {
      if (purchase?.PaymentStatus === "Pending") {
        return sum + Number(purchase?.TotalAmount || 0);
      }

      return sum;
    }, 0);
  }, 0);
  const totalPaidAmount = (Customerdata || [])
    .filter(item => item?.purchaseHistory?.[0]?.PaymentStatus === "Paid")
    .reduce(
      (total, item) =>
        total + Number(item?.purchaseHistory?.[0]?.TotalAmount || 0),
      0
    );
  const customerlen = (Customerdata || []).length;
  const Productdata = useSelector(state => state.Products.Products);
  const totalCategory = [
    ...new Set((Productdata || []).map(item => item.Category))

  ].length; console.log("Product Total Categary : ", totalCategory)
  useEffect(() => {
    getproduct();
    showCustomer();

  }, [])
  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Dashboard Cards */}

        <View style={styles.main}>
          <View style={styles.box}>
            <View style={styles.row}>
              <View
                style={{
                  position: 'absolute',
                  width: 180,
                  height: 180,
                  borderRadius: 90,
                  backgroundColor: 'rgba(255,255,255,0.15)',
                }}
              ></View>
              <Icon name="stats-chart" style={styles.icon1} />
              <Text style={styles.totaltext}>Total Sales</Text>
            </View>

            <Text style={styles.price}>₹{totalPaidAmount}</Text>

            <View style={styles.row}>
              {/* <Text style={styles.green}>+12.4%</Text>
              <Text style={styles.month}> This month</Text> */}
            </View>
          </View>

          <View style={styles.box}>
            <View style={styles.row}>

              <View
                style={{
                  position: 'absolute',
                  width: 180,
                  height: 180,

                  borderRadius: 90,
                  backgroundColor: 'rgba(255,255,255,0.15)',
                }}
              ></View>
              <Icon name="time-outline" style={styles.icon1} />
              <Text style={styles.totaltext}>Pending Payment</Text>
            </View>

            <Text style={styles.price}>₹{pendingPayment}</Text>

          </View>

          <View style={styles.box}>
            <View style={styles.row}>

              <View
                style={{
                  position: 'absolute',
                  width: 180,
                  height: 180,

                  borderRadius: 90,
                  backgroundColor: 'rgba(255,255,255,0.15)',
                }}
              ></View>
              <Icon name="cube-outline" style={styles.icon1} />
              <Text style={styles.totaltext}>Total Product</Text>
            </View>

            <Text style={styles.price}>{Productdata.length}</Text>
            <Text style={styles.month}>{totalCategory}   Categories</Text>
          </View>

          <View style={styles.box}>
            <View style={styles.row}>

              <View
                style={{
                  position: 'absolute',
                  width: 180,
                  height: 180,

                  borderRadius: 90,
                  backgroundColor: 'rgba(255,255,255,0.15)',
                }}
              ></View>
              <Icon name="people" style={styles.icon1} />
              <Text style={styles.totaltext}>Total Customer</Text>
            </View>

            <Text style={styles.price}>{customerlen}</Text>

            <View style={styles.row}>
              {/* <Text style={styles.green}>+48</Text>
              <Text style={styles.month}> New</Text> */}
            </View>
          </View>
        </View>

        {/* Quick Actions */}

        <Text style={styles.heading}>Quick Action</Text>

        <View style={styles.quickAction}>
          <TouchableOpacity style={styles.addproduct} onPress={() => navigation.navigate("Addproduct")}>
            <Icon name="add-circle-outline" style={styles.icon2} />
            <Text style={{ textAlign: 'center' }}>Add Product</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.addproduct} onPress={() => navigation.navigate("CreateBill")}>
            <Icon name="receipt-outline" style={styles.icon2} />
            <Text style={{ textAlign: 'center' }}>Create Bill</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.addproduct} onPress={() => navigation.navigate("AddCustumer")}>
            <Icon name="person-add-outline" style={styles.icon2} />
            <Text style={{ textAlign: 'center' }}>Add Customer</Text>
          </TouchableOpacity>
        </View>



      </ScrollView>
    </View>
  );
};

export default Dashboard;

const styles = StyleSheet.create({
  main: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    padding: 10,
  },

  box: {
    width: '48%',
    backgroundColor: '#ff7d6e', // red color
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,

    // shadow
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 10,
  },

  icon1: {
    fontSize: 24,
    color: 'red',
    backgroundColor: 'white',
    padding: 5,
    borderRadius: 50,
    marginRight: 10,
  },

  totaltext: {
    color: 'white',
    fontSize: 18,
  },

  price: {
    fontSize: 30,
    color: 'white',
    marginVertical: 10,
  },

  month: {
    color: 'white',
  },

  green: {
    color: 'lime',
    fontWeight: 'bold',
  },

  heading: {
    fontSize: 30,
    marginLeft: 15,
    marginVertical: 20,
  },

  quickAction: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
    alignItems: 'center',
  },

  addproduct: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    margin: 5,
  },

  icon2: {
    fontSize: 28,
    color: '#ee3e3e',
  },

  billrender: {
    backgroundColor: 'white',
    width: '95%',
    alignSelf: 'center',
    padding: 20,
    borderRadius: 12,
    elevation: 5,
  },

  billText: {
    fontSize: 16,
    color: 'black',
  },

  // bold: {
  //   fontWeight: 'bold',
  //   fontSize: 18,
  // },

  unpaid: {
    backgroundColor: 'red',
    color: 'white',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },
  biingcard: {
    backgroundColor: '#f7fffd',
    padding: 30,
    borderWidth: 0.001,
    borderRadius: 21,
    width: '90%',
  },
});
