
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

import AsyncStorage from '@react-native-async-storage/async-storage';

import { useNavigation } from '@react-navigation/native';
// import { useDispatch } from 'react-redux';
// import { setAuth } from '../../store/auth';

import axios from 'axios';

import { Base_url } from '../../service/config.js';

const Login = () => {
  const navigation = useNavigation();
  // const dispatch = useDispatch();

  // Email state
  const [Email, setEmail] = useState('');

  // Password state
  const [Password, setPassword] = useState('');

  // Password show/hide
  const [showPassword, setShowPassword] = useState(false);

  // Login function
  const LoginUser = async () => {
    try {
      const url = Base_url + '/user/login';

      const data = {
        Email: Email.trim(),
        Userpassword: Password,
      };

      console.log('LOGIN DATA:', data);

      // Login API
      const res = await axios.post(url, data);

      console.log('BACKEND RESPONSE:', res.data);

      // Login successful
      const isSuccess = res.data.status === 'ok' || res.data.status === true || Boolean(res.data.token);
      if (isSuccess) {
        const token = res.data.token;
        const userObj = res.data.user || res.data.data || null;

        console.log('TOKEN FROM LOGIN:', token);

        // Token check
        if (!token) {
          Alert.alert('Error', 'Token server se nahi mila');
          return;
        }

        // Token and User AsyncStorage mein save
        await AsyncStorage.setItem('token', token);
        if (userObj) {
          await AsyncStorage.setItem('user', JSON.stringify(userObj));
        }

        // Redux store mein User data & Token save karo
        // dispatch(
        //   setAuth({
        //     token: token,
        //     user: userObj,
        //     isLogged: true,
        //   })
        // );

        // Check token save hua ya nahi
        const savedToken = await AsyncStorage.getItem('token');

        console.log('SAVED TOKEN:', savedToken);

        if (!savedToken) {
          Alert.alert('Error', 'Token save nahi hua');
          return;
        }

        Alert.alert('Success', 'Login Successfully');

        // Main screen par bhejo
        navigation.replace('Main');
      } else {
        // Login failed
        Alert.alert(
          'Login Failed',
          res.data.message || 'Something went wrong'
        );
      }
    } catch (error) {
      console.log('LOGIN ERROR:', error);

      console.log(
        'SERVER RESPONSE:',
        error.response?.data
      );

      Alert.alert(
        'Login Error',
        error.response?.data?.message ||
        'Server se connection nahi ho raha'
      );
    }
  };

  return (
    <ScrollView
      style={{
        backgroundColor: 'white',
        flex: 1,
      }}
    >
      {/* TOP HEADER */}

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
        <View
          style={{
            bottom: 10,
            marginRight: 30,
          }}
        >
          {/* Logo and Text */}

          <View
            style={{
              flexDirection: 'row',
            }}
          >
            <Text
              style={{
                fontSize: 40,
                color: '#dc2525',
              }}
            >
              Vyapar
            </Text>

            <Text
              style={{
                fontSize: 40,
                color: '#00000000',
                fontWeight: 'bold',
              }}
            >
              App
            </Text>
          </View>

          <View>
            <Text
              style={{
                fontSize: 20,
              }}
            >
              Manage Custumers &
            </Text>

            <Text
              style={{
                fontSize: 21,
              }}
            >
              Shop Easily
            </Text>
          </View>
        </View>

        <Image
          source={require('../../image/login1.png')}
          style={{
            height: 130,
            width: 130,
            borderRadius: 7,
          }}
        />
      </View>

      {/* WELCOME TEXT */}

      <View
        style={{
          marginTop: 10,
        }}
      >
        <View style={styles.welltxt}>
          <Text
            style={{
              fontSize: 35,
              fontWeight: 'bold',
            }}
          >
            WellCome Back!
          </Text>

          <Text
            style={{
              fontSize: 19,
              top: 3,
            }}
          >
            Login to continue your journey.
          </Text>
        </View>

        {/* INPUT BOXES */}

        <View>
          {/* EMAIL INPUT */}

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
            }}
          >
            <Icon
              name="call-outline"
              size={24}
              style={{
                marginLeft: 10,
              }}
            />

            <TextInput
              placeholder="Enter Your Email & Number"
              style={{
                flex: 1,
                marginLeft: 10,
                fontSize: 20,
                color: 'gray',
                height: 55,
              }}
              value={Email}
              autoCapitalize="none"
              keyboardType="email-address"
              onChangeText={setEmail}
            />
          </View>

          {/* PASSWORD INPUT */}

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
            <Icon
              name="lock-closed-outline"
              size={24}
            />

            <TextInput
              placeholder="Enter Password"
              style={{
                flex: 1,
                marginLeft: 10,
                fontSize: 20,
                height: 55,
              }}
              value={Password}
              secureTextEntry={!showPassword}
              onChangeText={setPassword}
            />

            <TouchableOpacity
              onPress={() =>
                setShowPassword(!showPassword)
              }
            >
              <Icon
                name={
                  showPassword
                    ? 'eye-outline'
                    : 'eye-off-outline'
                }
                size={24}
                color="black"
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* FORGOT PASSWORD */}

        <View>
          <TouchableOpacity
            style={{
              width: '90%',
              alignItems: 'flex-end',
              marginTop: 10,
            }}
          >
            <Text
              style={{
                fontSize: 20,
                color: '#ff5a5a',
              }}
            >
              Forget Password
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* LOGIN BUTTON */}

      <View>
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
          <Text
            style={{
              textAlign: 'center',
              fontSize: 22,
              color: 'white',
            }}
          >
            Login
          </Text>
        </TouchableOpacity>

        {/* CREATE ACCOUNT */}

        <TouchableOpacity
          onPress={() =>
            navigation.navigate('Signin')
          }
          style={{
            width: '80%',
            alignSelf: 'center',
            justifyContent: 'center',
            padding: 15,
            marginTop: 30,
            borderRadius: 30,
            borderWidth: 1,
            borderColor: '#f27575',
          }}
        >
          <Text
            style={{
              textAlign: 'center',
              fontSize: 22,
              color: '#f27575',
            }}
          >
            Cretae New Account
          </Text>
        </TouchableOpacity>
      </View>

      {/* OR LOGIN */}

      <View>
        <Text
          style={{
            textAlign: 'center',
            fontSize: 20,
            padding: 20,
          }}
        >
          Or Login With
        </Text>
      </View>

      {/* SOCIAL LOGIN */}

      <View
        style={{
          width: '100%',
          alignItems: 'center',
          flexDirection: 'row',
          justifyContent: 'center',
          marginTop: 7,
        }}
      >
        {/* GOOGLE */}

        <View
          style={{
            marginRight: 20,
          }}
        >
          <TouchableOpacity
            style={{
              alignItems: 'center',
              padding: 5,
              borderRadius: 50,
            }}
          >
            <Image
              source={require('../../image/google1.png')}
              style={{
                height: 45,
                width: 45,
              }}
            />
          </TouchableOpacity>
        </View>

        {/* FACEBOOK */}

        <TouchableOpacity
          style={{
            alignItems: 'center',
            padding: 1,
            borderRadius: 50,
          }}
        >
          <Image
            source={require('../../image/facebook1.png')}
            style={{
              height: 55,
              width: 55,
            }}
          />
        </TouchableOpacity>
      </View>

      {/* FOOTER */}

      <View
        style={{
          top: 70,
        }}
      >
        <Text
          style={{
            textAlign: 'center',
            fontSize: 17,
          }}
        >
          Secure ⋅ Fast ⋅ Trusted
        </Text>
      </View>
    </ScrollView>
  );
};

export default Login;

const styles = StyleSheet.create({
  welltxt: {
    marginLeft: 30,
    padding: 10,
    paddingTop: 10,
    borderTopRightRadius: 10,
  },
});

