import React, { useEffect } from "react";
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Image,
    TouchableOpacity,
    Alert,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import FontAwesome5 from "react-native-vector-icons/FontAwesome5";
import Feather from "react-native-vector-icons/Feather";
import { useRoute } from "@react-navigation/native";
import { deleteProduct } from "../../service/api/productapi";
import { useNavigation } from '@react-navigation/native';
import { useSelector } from "react-redux";

const ViewProduct = () => {
 

    const navigation = useNavigation();
    const route = useRoute();
    const product = route.params?.product;
    const deleteclick = async (productId) => {
        try {
            const result = await deleteProduct(productId);

            console.log("DELETE RESULT:", result);

            if (result?.success) {
                Alert.alert("Success", "Product deleted successfully", [
                    {
                        text: "OK",
                        onPress: () => navigation.navigate("Main"),
                    },
                ]);
            } else {
                Alert.alert(
                    "Error",
                    result?.message || "Product Not delete , Error"
                );
            }

        } catch (error) {
            console.log("DELETE ERROR:", error);
            Alert.alert("Error", "Something went wrong");
        }
    };
    if (!product) {
        return (
            <View style={styles.center}>
                <Text>Product Not Found</Text>
            </View>
        );
    }

    const Box = ({ icon, title, value, color }) => (
        <View style={styles.box}>
            <View style={styles.boxHeader}>
                {icon}

            </View>

            <Text style={styles.boxTitle}>{title}</Text>

            <Text style={[styles.boxValue, color && { color }]}>
                {value}
            </Text>
        </View>
    );



    return (
        <ScrollView
            style={styles.container}
            showsVerticalScrollIndicator={false}
        >
            <View style={styles.imageContainer}>
                <Image
                    source={{ uri: product.ProductImage }}
                    style={styles.image}
                />

                <View style={styles.overlay} />

                <TouchableOpacity style={styles.backBtn}>
                    <Ionicons
                        name="arrow-back"
                        size={24}
                        color="#fff"
                    />
                </TouchableOpacity>

                <TouchableOpacity style={styles.shareBtn}>
                    <Ionicons
                        name="share-social-outline"
                        size={24}
                        color="#fff"
                    />
                </TouchableOpacity>
            </View>

            <View style={styles.card}>

                <View style={styles.drag} />

                <Text style={styles.name}>
                    {product.Name}
                </Text>

                <View style={styles.row}>
                    <Box
                        title="Category"
                        value={product.Category}
                        icon={
                            <Ionicons
                                name="folder-outline"
                                size={22}
                                color="#555"
                            />
                        }
                    />

                    <Box
                        title="Sell Price"
                        value={`₹ ${product.SellPrice}`}
                        color="#2E7D32"
                        icon={
                            <MaterialCommunityIcons
                                name="sale"
                                size={22}
                                color="#555"
                            />
                        }
                    />
                </View>

                <View style={styles.row}>
                    <Box
                        title="Cost Price"
                        value={`₹ ${product.CostPrice}`}
                        icon={
                            <FontAwesome5
                                name="coins"
                                size={18}
                                color="#555"
                            />
                        }
                    />

                    <Box
                        title="Stock"
                        value={`${product.StockQuantity}`}
                        color="#2E7D32"
                        icon={
                            <MaterialCommunityIcons
                                name="package-variant"
                                size={22}
                                color="#555"
                            />
                        }
                    />
                </View>

                <View style={styles.row}>
                    <Box
                        title="HSN"
                        value={product.HSN || "N/A"}
                        icon={
                            <Ionicons
                                name="document-text-outline"
                                size={22}
                                color="#555"
                            />
                        }
                    />

                    <Box
                        title="Unit"
                        value={product.Unit}
                        icon={
                            <MaterialCommunityIcons
                                name="ruler"
                                size={22}
                                color="#555"
                            />
                        }
                    />
                </View>

                <View style={styles.descCard}>
                    <Text style={styles.descTitle}>
                        Description
                    </Text>

                    <Text style={styles.desc}>
                        {product.Description || "No Description"}
                    </Text>
                </View>

                <Text style={styles.quick}>
                    Quick Actions
                </Text>

                <View style={styles.buttonRow}>
                    <TouchableOpacity style={styles.editBtn}>
                        <Text style={styles.editText}>
                            Edit Item
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.deleteBtn} onPress={() => deleteclick(product._id)}>
                        <Text style={styles.deleteText}>
                            Delete Item
                        </Text>
                    </TouchableOpacity>
                </View>

            </View>

        </ScrollView>
    );

};

export default ViewProduct;
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F4F5FA",
    },

    center: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },

    imageContainer: {
        width: "100%",
        height: 320,
        position: "relative",
    },

    image: {
        width: "100%",
        height: "100%",
        resizeMode: "cover",
    },

    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: "rgba(0,0,0,0.18)",
    },

    backBtn: {
        position: "absolute",
        top: 45,
        left: 20,
        width: 42,
        height: 42,
        borderRadius: 21,
        backgroundColor: "rgba(255,255,255,0.25)",
        justifyContent: "center",
        alignItems: "center",
    },

    shareBtn: {
        position: "absolute",
        top: 45,
        right: 20,
        width: 42,
        height: 42,
        borderRadius: 21,
        backgroundColor: "rgba(255,255,255,0.25)",
        justifyContent: "center",
        alignItems: "center",
    },

    card: {
        backgroundColor: "#fff",
        marginTop: -35,
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        padding: 20,
        elevation: 8,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 10,
        shadowOffset: {
            width: 0,
            height: -2,
        },
        paddingBottom: 30,
    },

    drag: {
        width: 55,
        height: 5,
        backgroundColor: "#d0d0d0",
        borderRadius: 10,
        alignSelf: "center",
        marginBottom: 20,
    },

    name: {
        fontSize: 26,
        fontWeight: "bold",
        color: "#222",
        marginBottom: 20,
    },

    row: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 15,
    },

    box: {
        width: "48%",
        backgroundColor: "#fff",
        borderRadius: 18,
        padding: 15,
        elevation: 3,
        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowRadius: 5,
        shadowOffset: {
            width: 0,
            height: 2,
        },
    },

    boxHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 10,
    },

    boxTitle: {
        fontSize: 13,
        color: "#888",
        marginBottom: 5,
    },

    boxValue: {
        fontSize: 18,
        fontWeight: "700",
        color: "#222",
    },

    descCard: {
        backgroundColor: "#fff",
        marginTop: 10,
        borderRadius: 18,
        padding: 18,
        elevation: 3,
        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowRadius: 5,
        shadowOffset: {
            width: 0,
            height: 2,
        },
    },

    descTitle: {
        fontSize: 18,
        fontWeight: "700",
        color: "#222",
        marginBottom: 10,
    },

    desc: {
        fontSize: 15,
        color: "#666",
        lineHeight: 24,
    },

    quick: {
        fontSize: 20,
        fontWeight: "700",
        marginTop: 25,
        marginBottom: 15,
        color: "#222",
    },

    buttonRow: {
        flexDirection: "row",
        justifyContent: "space-between",
    },

    editBtn: {
        width: "48%",
        backgroundColor: "#F07D7D",
        paddingVertical: 15,
        borderRadius: 14,
        alignItems: "center",
    },

    deleteBtn: {
        width: "48%",
        borderWidth: 1.5,
        borderColor: "#F07D7D",
        paddingVertical: 15,
        borderRadius: 14,
        alignItems: "center",
        backgroundColor: "#fff",
    },

    editText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "700",
    },

    deleteText: {
        color: "#F07D7D",
        fontSize: 16,
        fontWeight: "700",
    },
});