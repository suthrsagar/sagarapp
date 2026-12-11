import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useCallback, useState } from 'react'
import axios from 'axios';
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Base_url } from '../../service/config';
import { useFocusEffect } from "@react-navigation/native";
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from "@react-navigation/native";
import { useSelector } from 'react-redux';
const Allproducts = () => {
    const [productshow, setproductshow] = useState([]);
    const navigation = useNavigation();
    const Productdata = useSelector(state => state.Products.Products);

    // useFocusEffect(
    //     useCallback(() => {
    //         const getproduct = async () => {

    //             try {
    //                 const token = await AsyncStorage.getItem("token");
    //                 const url = Base_url + "/product/user/show";
    //                 const res = await axios.post(url, {}, {
    //                     headers: {
    //                         Authorization: token,
    //                     },
    //                 });
    //                 console.log(res.data.data);

    //                 setproductshow(res.data.data)
    //             }
    //             catch (err) {
    //                 console.log(Base_url + "/product/user/show")
    //                 console.log("Sameting went wrong : ", err)
    //             }
    //         }
    //         getproduct();

    //     }, [])
    // )
    return (
        <View style={{ padding: 15 }}>
            <View style={{ padding: 15 }}>
                <Text style={{ fontSize: 30 }}>All product</Text>
            </View>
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

                        <View style={styles.topRow}>
                            <Text numberOfLines={1} style={styles.productName}>
                                {item.Name}
                            </Text>

                            <Text style={styles.price}>
                                ₹ {item.SellPrice}/-
                            </Text>
                        </View>

                        <View style={styles.categoryView}>
                            <MaterialCommunityIcons
                                name="shape-outline"
                                size={15}
                                color="#EF4444"
                            />
                            <Text style={styles.category}>
                                {item.Category}
                            </Text>
                        </View>

                        <View style={styles.stockRow}>

                            <View style={styles.stockBadge}>
                                <MaterialCommunityIcons
                                    name="package-variant"
                                    size={15}
                                    color="#eb6c63fb"
                                />
                                <Text style={styles.stockText}>
                                    {item.StockQuantity} In Stock
                                </Text>
                            </View>



                        </View>



                    </View>

                </TouchableOpacity>
            ))}
        </View>
    )
}

export default Allproducts

const styles = StyleSheet.create({
    card: {
        flexDirection: "row",
        backgroundColor: "#fff",
        borderRadius: 18,
        padding: 14,
        marginBottom: 15,
        elevation: 4
    },

    productImage: {
        width: 95,
        height: 95,
        borderRadius: 12,
        backgroundColor: "#f5f5f5"
    },

    productInfo: {
        flex: 1,
        marginLeft: 15
    },

    topRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center"
    },

    productName: {
        fontSize: 18,
        fontWeight: "700",
        color: "#222",
        flex: 1
    },

    price: {
        fontSize: 18,
        color: "#22C55E",
        fontWeight: "bold"
    },

    categoryView: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 8
    },

    category: {
        marginLeft: 5,
        color: "#666",
        fontSize: 14
    },

    stockRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 12
    },

    stockBadge: {
        flexDirection: "row",
        alignItems: "center",

        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 20
    },

    stockText: {
        marginLeft: 4,
        color: "#050505",
        fontWeight: "600"
    },

    hsnBadge: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#F3F4F6",
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 20
    },


})