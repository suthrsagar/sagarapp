import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Base_url } from "../config";
import mystore from "../../Redux/store/mystore";
import { setCustumer } from "../../Redux/slice/Custumerslice";

interface CustomerData {
    CustomerName: String;
    MobileNumber: String;
    Email: String;
    Address: String;
    City: String;
    Pincode: String;
    purchaseHistory?: any[];
}

export const addCustomer = async (customerData: CustomerData) => {
    try {
        const token = await AsyncStorage.getItem("token");
        if (!token) {
            throw new Error("Token not found");
        }
        const response = await axios.post(
            `${Base_url}/custmer/add`,
            customerData,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json',
                },
            },
        );
        return response.data;
    } catch (error: any) {
        console.log(
            'Add Customer API Error:',
            error.response?.data || error.message,
        );
        throw error;
    }
};

export const showCustomer = async () => {
    try {
        const token = await AsyncStorage.getItem('token');
        let res;
        try {
            res = await axios.post(
                `${Base_url}/customer/user/show`,
                {},
                {
                    headers: {
                        Authorization: token ? `Bearer ${token}` : '',
                    },
                },
            );
        } catch (e) {
            res = await axios.get(`${Base_url}/custmer/show`);
        }
        const custmer = res.data?.data || res.data || [];
        mystore.dispatch(setCustumer(Array.isArray(custmer) ? custmer : []));
        return custmer;
    } catch (error: any) {
        console.log(error);
        return [];
    }
};
