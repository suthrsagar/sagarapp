// productapi.ts
import { Base_url } from '../../service/config.js';
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import mystore from '../../Redux/store/mystore.js';
import { setProducts } from '../../Redux/slice/Productslice.js';

export const deleteProduct = async (productId: any) => {
    try {
        const token = await AsyncStorage.getItem("token");

        if (!token) {
            return null;
        }

        const response = await axios.delete(
            `${Base_url}/Product/delete/${productId}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );
        return response.data;

    } catch (error: any) {
        console.log(
            "DELETE ERROR:",
            error.response?.data || error.message
        );

        return null;
    }
};
export const getproduct = async () => {

    try {
        const token = await AsyncStorage.getItem("token");
        const url = Base_url + "/product/user/show";
        const res = await axios.post(url, {}, {
            headers: {
                Authorization: token,
            },
        });

        const products = res.data.data
        mystore.dispatch(setProducts(products));


    }
    catch (err: any) {
        console.log(Base_url + "/product/user/show")
        console.log("Sameting went wrong : ", err)
    }
}
getproduct();

