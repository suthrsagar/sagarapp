import React, { useCallback, useEffect, useState } from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ScrollView,
  Modal,
} from 'react-native';

import { useFocusEffect } from "@react-navigation/native";
import Icon from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import axios from 'axios';
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Base_url } from '../../service/config';
import { useSelector } from 'react-redux';
import { getproduct } from '../../service/api/productapi';

const Product = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const navigation = useNavigation();
  // const [productshow, setproductshow] = useState([]);
  const Productdata = useSelector(state => state.Products.Products);
   console.log("redux", Productdata)
  useEffect(() => {
   
    getproduct();
  },[])


  return (
    <View style={{ flex: 1 }}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <View style={styles.main}>
          <View style={styles.cardHeader}>
            <Text style={styles.heading}>Product</Text>

            <View style={{ flexDirection: 'row' }}>
              <TouchableOpacity style={styles.iconBtn}>
                <Icon name="filter-outline" size={24} color="black" />
              </TouchableOpacity>

              <TouchableOpacity style={styles.iconBtn}>
                <Icon name="barcode-outline" size={24} color="black" />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.searchBox}>
            <Icon name="search" size={22} color="gray" />

            <TextInput
              placeholder="Search Product"
              placeholderTextColor="gray"
              style={styles.input}
            />

            <Icon name="mic" size={22} color="gray" />
          </View>
        </View>

        <View style={styles.btnView}>
          <TouchableOpacity style={styles.btn}>
            <MaterialCommunityIcons
              name="clock-alert-outline"
              size={28}
              color="#fff"
            />
            <Text style={styles.btnText}>Expire Stock</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.btn}>
            <MaterialCommunityIcons name="trending-down" size={28} color="#fff" />
            <Text style={styles.btnText}>Low Stock</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.btn}>
            <MaterialCommunityIcons
              name="package-variant"
              size={28}
              color="#fff"
            />
            <Text style={styles.btnText}>Recent Added</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.btn}>
            <MaterialCommunityIcons name="trending-up" size={28} color="#fff" />
            <Text style={styles.btnText}>Trending Product</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.inventoryCard}>
          <View style={{ flex: 1 }}>
            <Text style={styles.inventoryTitle}>Smart Inventory Management</Text>

            <Text style={styles.inventorySubTitle}>Track products instantly</Text>

            <TouchableOpacity style={styles.exploreBtn}>
              <Text style={styles.exploreText}>Explore</Text>
            </TouchableOpacity>
          </View>

          <Image
            source={require('../../image/product.png')}
            style={styles.image}
            resizeMode="contain"
          />
        </View>

        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <View style={{ marginLeft: 30 }}>
            <Text style={{ fontSize: 20, color: 'black', fontWeight: 'bold' }}>All products</Text>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate("allproducts")}>
            <View style={{ marginRight: 30, flexDirection: 'row' }}>
              <Text style={{ fontSize: 17, paddingRight: 10, fontWeight: '270' }}>View All</Text>

              <MaterialCommunityIcons
                name="arrow-right"
                size={17}
                color="#000"
              />
            </View>
          </TouchableOpacity>
        </View>

        <View>
          {Productdata.map((item) => (
            <TouchableOpacity
              key={item._id}
              style={styles.card}
              onPress={() =>
                navigation.navigate("ViewProduct", {
                  product: item,
                })
              }
            >

              <Image
                source={{ uri: item.ProductImage }}
                style={styles.productImage}
              />

              <View style={styles.productInfo}>


                <View style={styles.row}>
                  <Text style={styles.productName}>{item.Name}</Text>
                  <Text style={styles.price}>₹ {item.SellPrice}/-</Text>
                </View>

                <View style={styles.row}>
                  <Text>{item.Category}</Text>
                  <Text>Stock : {item.StockQuantity}</Text>
                </View>

                <Text style={styles.hsn}>
                  HSN : {item.HSN || "N/A"}
                </Text>

              </View>
            </TouchableOpacity>

          ))}

        </View>

      </ScrollView>
      <TouchableOpacity
        style={styles.floatingBtn}
        onPress={() => setModalVisible(true)}
      >
        <Icon name="add" size={30} color="#eedfdf" />
      </TouchableOpacity>
      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <TouchableOpacity
              style={styles.closeBtn}
              onPress={() => setModalVisible(false)}
            >
              <Icon name="close" size={28} color="#000" />
            </TouchableOpacity>

            <Text style={styles.modalTitle}>Select Any Option</Text>

            <TouchableOpacity style={styles.optionBtn} onPress={() => navigation.navigate("Addproduct")}>
              <Icon name="add-circle-outline" size={22} />
              <Text style={styles.optionText}>New Product</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.optionBtn}>
              <Icon name="cube-outline" size={22} />
              <Text style={styles.optionText}>Stock Update</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.optionBtn}>
              <Icon name="barcode-outline" size={22} />
              <Text style={styles.optionText}>Barcode Scan</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View >
  );
};

export default Product;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    marginHorizontal: 15,
    marginTop: 15,
    padding: 15,
    borderRadius: 15,
    elevation: 1.9,
  },

  productImage: {
    width: 90,
    height: 90,
    borderRadius: 10
  },

  productInfo: {
    flex: 1,
    marginLeft: 15,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },

  productName: {
    fontSize: 18,
    fontWeight: "bold",
  },

  price: {
    color: "green",
    fontWeight: "bold",
    fontSize: 18,
  },

  hsn: {
    color: "#666",
  },
  cord2: {
    backgroundColor: '#ffafaf',
    padding: 20,
    margin: 20,
    borderRadius: 10
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },

  modalContainer: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    padding: 20,
    minHeight: 280,
  },

  closeBtn: {
    alignSelf: 'flex-end',
  },

  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 25,
  },

  optionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#f0eaea',
    borderRadius: 10,
    marginBottom: 12,
  },

  optionText: {
    marginLeft: 12,
    fontSize: 16,
    fontStyle: 'robot',
  },
  main: {
    backgroundColor: '#fff',
    width: '92%',
    alignSelf: 'center',
    marginTop: 20,
    borderRadius: 20,
    padding: 15,
    elevation: 4,

  },

  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  heading: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#000',
  },

  iconBtn: {
    marginLeft: 10,
  },

  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 15,
    paddingHorizontal: 12,
    marginTop: 25,
    height: 55,
  },

  input: {
    flex: 1,
    fontSize: 17,
    marginHorizontal: 10,
    color: '#000',
  },

  btnView: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-evenly',
    marginTop: 20,
  },
  floatingBtn: {
    position: 'absolute',
    bottom: 30,
    right: 20,
    backgroundColor: '#e74c3c',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,

  },
  btn: {
    backgroundColor: '#EF4444',
    width: '45%',
    height: 95,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },

  btnText: {
    color: '#fff',
    fontSize: 13,
    textAlign: 'center',
    marginTop: 5,
    fontWeight: '600',
  },

  inventoryCard: {
    width: '92%',
    alignSelf: 'center',
    marginTop: 20,
    backgroundColor: '#EF4444',
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    marginBottom: 30,
  },

  inventoryTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },

  inventorySubTitle: {
    fontSize: 15,
    color: '#fff',
    marginTop: 8,
  },

  exploreBtn: {
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
    marginTop: 15,
    alignSelf: 'flex-start',
  },

  exploreText: {
    color: '#EF4444',
    fontWeight: 'bold',
  },

  image: {
    width: 130,
    height: 130,
  },
  image1: {
    width: 150,
    height: 150,
  },
  cord3: {
    backgroundColor: 'white',
    width: '40%',
    marginLeft: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 20,
  },
  brder: {
    backgroundColor: 'red',
    height: 10,
    width: '90%',
  }
});
