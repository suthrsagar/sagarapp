import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState } from 'react';
import Icon from 'react-native-vector-icons/Ionicons';
// import { data } from '../../Componets/data';
import { useNavigation } from '@react-navigation/native';
// import { data } from '../../Componets/data';
import axios from "axios";
// main funtion 
import {Base_url} from '../../service/config.js'
const Sign = () => {
  const navigation = useNavigation();
  const [showpass, setpass] = useState(false);
  const [showconformepass, setshowconformepass] = useState(false);
  const [Shop, setShop] = useState('');
  const [Ower, setOwer] = useState('');
  const [Mobileno, setMobileno] = useState('');
  const [Email, SetEmail] = useState('');
  const [Userpassword, setUserpassword] = useState('');
  const [passverfy, setpassverfy] = useState();
  const [Address, setAddress] = useState('');
  const LoginUser = async () => {

    // mobile number lenth and vaoidton
    if (Mobileno.length !== 10) {
      Alert.alert("Please Enter valid Mobile Number");
      return;
    }

    // data feaild fill requred
    if (
      !Shop.trim() ||
      !Mobileno.trim() ||
      !Email.trim() ||
      !Userpassword.trim() ||
      !Address.trim() ||
      !Ower.trim()
    ) {
      Alert.alert("Please fill all fields");
      return;
    }

    // poassword matching
    if (Userpassword !== passverfy) {
      Alert.alert("Password and Confirm Password do not match");
      return;
    }

    // email condition
    const emailverfy = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailverfy.test(Email)) {
      Alert.alert("Enter valid email");
      return;
    }
    const url = Base_url+'/user/register';

    const data = {
      ShopName: Shop,
      OwerName: Ower,
      Mobile: Mobileno,
      Email: Email,
      Address: Address,
      Userpassword: Userpassword,
    };

    axios.post(url, data)
      .then((response) => {
        console.log("Success:", response.data);
        Alert.alert("Success", response.data.message);
        if (response.data.message == "account has be created") {
          navigation.navigate('Login')
        }
      })
      .catch((error) => {
        console.log("Full Error:", error);
        console.log("Message:", error.message);
        console.log("Response:", error.response);
        console.log("Data:", error.response?.data);
        console.log("Status:", error.response?.status);

       
      });
  }


  return (

    <ScrollView style={{ backgroundColor: 'white', flex: 1 }}
      contentContainerStyle={{ paddingBottom: 100 }} >
      {/* <View style={{ backgroundColor: 'white', flex: 1 }}> */}
      <View
        style={{
          paddingLeft: 20,

          backgroundColor: '#edf2f7',
          flexDirection: 'row',
          height: '22%',
          paddingBottom: 1,
          paddingTop: 35,
          justifyContent: 'space-around',
          alignItems: 'center',
          borderBottomRightRadius: 40,
          borderWidth: 0.15,
          borderBottomLeftRadius: 40,
        }}
      >
        <View style={{ bottom: 10, marginRight: 30 }}>
          {/* logo and txt  */}
          <View style={{ flexDirection: 'row' }}>
            <Text style={{ fontSize: 40, color: '#dc2525' }}>Vyapar</Text>
            <Text
              style={{ fontSize: 40, color: '#00000000', fontWeight: 'bold' }}
            >
              App
            </Text>
          </View>
          <View style={{}}>
            <Text style={{ fontSize: 20 }}>Manage Custumers &</Text>
            <Text style={{ fontSize: 21 }}>Shop Easily</Text>
          </View>
        </View>
        <Image
          source={require('../../image/login1.png')}
          style={{
            height: 130,
            width: 130,
            borderRadius: 7,
            // shadowOffset: -1,
            // shadowColor: 'black',
            // shadowOpacity: '0%',
          }} />
      </View>

      {/* well come txt  */}
      <View style={{ marginTop: 10 }}>
        {/* wlll txttx */}
        <View style={styles.welltxt}>
          <Text style={{ fontSize: 35, fontWeight: 'bold' }}>
            Create New Account
          </Text>
          <Text style={{ fontSize: 19, top: 3 }}>
            Fill in the details to get stared.
          </Text>
        </View>

        {/* init bbox */}
        <View style={{}}>


          {/* shop name input */}


          <View
            style={{
              flexDirection: 'row',
              borderWidth: 1,
              width: '85%',
              alignSelf: 'center',
              backgroundColor: '#EFF2F7',
              alignItems: 'center',
              borderRadius: 20,
              marginTop: 30,
            }}>
            <Icon name="storefront-outline" size={24} style={{ marginLeft: 10 }} />
            <TextInput
              placeholder="Enter Shop Name"
              style={{
                marginLeft: 10,
                fontSize: 20,
                color: 'black',
                height: 55,
                
              }}placeholderTextColor={'#949494'}
              onChangeText={(text) => setShop(text)} />
          </View>

          {/* Ower name input box */}


          <View
            style={{
              flexDirection: 'row',
              borderWidth: 1,
              width: '85%',
              alignSelf: 'center',
              backgroundColor: '#EFF2F7',
              alignItems: 'center',
              borderRadius: 20,
              marginTop: 30,
            }}>
            <Icon name="person-outline" size={24} style={{ marginLeft: 10 }} />
            <TextInput
              placeholder="Owner Name"
              style={{
                marginLeft: 10,
                fontSize: 20,
                color: 'black',
                height: 55,

              }}placeholderTextColor={'#949494'}
              onChangeText={(text) => setOwer(text)} />
          </View>

          {/* next mobile number inputbox */}


          <View
            style={{
              flexDirection: 'row',
              borderWidth: 1,
              width: '85%',
              alignSelf: 'center',
              backgroundColor: '#EFF2F7',
              alignItems: 'center',
              borderRadius: 20,
              marginTop: 30,
            }}>
            <Icon name="call-outline" size={24} style={{ marginLeft: 10 }} />
            <TextInput
              placeholder="Enter Mobile Number "
              style={{
                marginLeft: 10,
                fontSize: 20,
                color: 'black',
                height: 55,
              }}
placeholderTextColor={'#949494'}
              keyboardType='numeric'
              onChangeText={(text) => setMobileno(text)}
              maxLength={10} />
          </View>


          {/* next  Email */}


          <View
            style={{
              flexDirection: 'row',
              borderWidth: 1,
              width: '85%',
              alignSelf: 'center',
              backgroundColor: '#EFF2F7',
              alignItems: 'center',
              borderRadius: 20,
              marginTop: 30,
            }}>
            <Icon name="mail-outline" size={24} style={{ marginLeft: 10 }} />
            <TextInput
              placeholder="Enter Your Email Address"
              style={{
                marginLeft: 10,
                fontSize: 20,
                color: 'black',
                height: 55,
              }}placeholderTextColor={'#949494'}
              autoCapitalize='none'
              keyboardType="email-address"
              onChangeText={(text) => SetEmail(text)} />
          </View>

          {/* next  password create */}

          <View
            style={{
              flexDirection: 'row',
              borderWidth: 1,
              width: '85%',
              alignSelf: 'center',
              backgroundColor: '#EFF2F7',
              alignItems: 'center',
              borderRadius: 20,
              marginTop: 30,
            }}>
            <Icon name="map-outline" size={24} style={{ marginLeft: 10 }} />
            <TextInput
              placeholder="Enter your Address"
              style={{
                marginLeft: 10,
                fontSize: 20,
                color: 'black',
                height: 55,
              }}placeholderTextColor={'#949494'}
              onChangeText={(text) => setAddress(text)} />
          </View>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              borderWidth: 1,
              width: '85%',
              alignSelf: 'center',
              backgroundColor: '#EFF2F7',
              borderRadius: 20,
              marginTop: 30,
              paddingHorizontal: 10,
            }}
          >
            <Icon name="lock-closed-outline" size={24} />
            <TextInput
              placeholder="Enter Password"
              style={{
                flex: 1,
                marginLeft: 10,
                fontSize: 20,
                height: 55,
                color: 'black',
              }}placeholderTextColor={'#949494'}
              secureTextEntry={!showpass}
              onChangeText={(text) => setUserpassword(text)} />
            <TouchableOpacity onPress={() => setpass(!showpass)} >
              <Icon name={showpass ? "eye-outline" : "eye-off-outline"} size={24} color="black" />

            </TouchableOpacity>
          </View>
        </View>


        {/* confirm  password  */}


        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            borderWidth: 1,
            width: '85%',
            alignSelf: 'center',
            backgroundColor: '#EFF2F7',
            borderRadius: 20,
            marginTop: 30,
            paddingHorizontal: 10,
          }}
        >
          <Icon name="lock-closed-outline" size={24} />
          <TextInput
            placeholder="Confirm Password"
            style={{
              flex: 1,
              marginLeft: 10,
              fontSize: 20,
              height: 55,
              color: 'black'
            }}placeholderTextColor={'#949494'}
            onChangeText={(text) => setpassverfy(text)}
            secureTextEntry={!showconformepass}
          />
          {/* <TouchableOpacity onPress={() => {setpass(!showconformepass)}}> */}
          <TouchableOpacity onPress={() => { setshowconformepass(!showconformepass) }} >

            <Icon name={showconformepass ? "eye-outline" : "eye-off-outline"} size={24} color="black" />
          </TouchableOpacity>
        </View>
        {/* <View>
          <TouchableOpacity
            style={{ width: '90%', alignItems: 'flex-end', marginTop: 10 }}
          >
            <Text style={{ fontSize: 20, color: '#ff5a5a' }}>
              Forget Password
            </Text>
          </TouchableOpacity>
        </View> */}
      </View>
      <View>

        {/* login btn */}
        <TouchableOpacity
          style={{
            backgroundColor: '#f27575',
            width: '80%',
            alignSelf: 'center',
            justifyContent: 'center',
            padding: 15,
            marginTop: 40,
            borderRadius: 30,
          }}
          onPress={LoginUser}
        >

          <Text style={{ textAlign: 'center', fontSize: 22, color: 'white' }}>
            Register
          </Text>
        </TouchableOpacity>



        <TouchableOpacity onPress={() => navigation.navigate('Login')}
          style={{
            // backgroundColor: '#f27575',

            width: '80%',
            alignSelf: 'center',
            justifyContent: 'center',
            padding: 15,
            marginTop: 30,
            borderRadius: 30,
            borderWidth: 1,
            borderColor: '#f27575',
            flexDirection: "row"
          }}
        >
          <Text style={{ textAlign: 'center', fontSize: 22, color: '#000000', paddingRight: 8 }}>
            Already have an Account?
          </Text>
          <Text style={{ textAlign: 'center', fontSize: 22, color: '#f27575', }}>Login</Text>
        </TouchableOpacity>
      </View>
      <View>
        <Text style={{ textAlign: 'center', fontSize: 20, padding: 20 }}>
          Or Register With
        </Text>
      </View>


      <View
        style={{
          width: '100%',
          alignItems: 'center',
          flexDirection: 'row',
          justifyContent: 'center',
          marginTop: 7,
        }}
      >
        <View style={{ marginRight: 20 }}>
          <TouchableOpacity
            style={{
              alignItems: 'center',
              // borderWidth: 0.5,
              padding: 5,
              borderRadius: 50,
            }}
          >
            <Image
              source={require('../../image/google1.png')}
              style={{ height: 45, width: 45 }}
            />
            {/* <Icon name="logo-google" size={28} color="#DB4437" /> */}
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          style={{
            alignItems: 'center',
            // borderWidth: 0.5,
            padding: 1,
            borderRadius: 50,
          }}
        >
          <Image
            source={require('../../image/facebook1.png')}
            style={{ height: 55, width: 55 }}
          />
          {/* <Icon name="logo-google" size={28} color="#DB4437" /> */}
        </TouchableOpacity>
      </View>

      <View style={{ marginTop: 30, marginBottom: 30 }}>
        <Text style={{ textAlign: "center", fontSize: 17, color: 'gray' }}>
          Secure • Fast • Trusted
        </Text>
      </View>

      {/* </View> */}
    </ScrollView>
  );
};

export default Sign;

const styles = StyleSheet.create({
  welltxt: {
    marginLeft: 30,
    // marginTop:10,
    padding: 10,
    paddingTop: 10,
    borderTopRightRadius: 10,
  },
});
