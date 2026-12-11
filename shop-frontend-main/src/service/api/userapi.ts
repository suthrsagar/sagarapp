import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
// import { store } from "../../store/index.js";
// import { setAuth } from "../../store/auth/index.js";
import { Base_url } from "../config.js";
// import { useSelector } from "react-redux";
import { setuser } from "../../Redux/slice/UserSlice.js";
import mystore from "../../Redux/store/mystore.js";
export const getuserdata = async () => {

  try {
    const token = await AsyncStorage.getItem("token");

    if (!token) return null;

    const response = await axios.get(
      Base_url + "/user/userdata",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const user = response.data.data;
    mystore.dispatch(setuser(user))

    return user;

  } catch (error: any) {
    console.log(
      "USER API ERROR:",
      error.response?.data || error.message
    );

    return null;
  }
};