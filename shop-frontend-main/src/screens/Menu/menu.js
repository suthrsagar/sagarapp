import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import Icon from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Base_url } from '../../service/config';
import { getuserdata } from '../../service/api/userapi.ts'
import { useDispatch, useSelector } from "react-redux";
const Menu = () => {
  const navigation = useNavigation();
  const [userdata, setuserdata] = useState('')
  const [email, setemail] = useState('');
  const [shop, setshop] = useState('');
  const [owner, setowner] = useState('');
  const [Address, setAddress] = useState('');
  const dispatch = useDispatch();
  const user = useSelector(state => state.users.users)

  const Logout = async () => {
    try {
      await AsyncStorage.removeItem("token");
      navigation.replace("Login")
    } catch (error) {
      console.log(error)
    }
  }
  return (

    <View style={styles.main}>
      <ScrollView horizontal={false}>
        <View style={styles.card}>
          <View
            style={{
              position: 'absolute',
              width: 180,
              height: 180,
              top: -40,
              right: -50,
              borderRadius: 90,
              backgroundColor: 'rgba(255,255,255,0.15)',
            }}
          ></View>

          <View
            style={{
              position: 'absolute',
              width: 180,
              height: 180,

              borderRadius: 90,
              backgroundColor: 'rgba(255,255,255,0.15)',
            }}
          ></View>
          {/* data */}
          <View style={styles.row}>
            <Image
              source={require('../../image/persion.png')}
              style={styles.image}
            />

            <View style={styles.txtdibibaa}>
              <Text style={styles.name}>{user?.OwerName}</Text>
              <Text style={styles.location}>{user?.Address}</Text>

              <TouchableOpacity style={styles.button}>
                <Text style={styles.buttonText}>Edit Profile</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-evenly',
            marginTop: 10,
          }}
        >
          <View
            style={{
              marginRight: 10,
              top: 10,
              width: '40%',
            }}
          >
            <TouchableOpacity style={styles.btn3}>
              <Icon name="storefront-outline" style={styles.icon2} />
              <View>
                <Text style={{ fontSize: 18 }}>Manage </Text>
                <Text style={{ fontSize: 18 }}>Business </Text>
                <Text style={{ fontSize: 18 }}>Profile </Text>
              </View>
            </TouchableOpacity>
          </View>
          <View
            style={{
              justifyContent: 'flex-start',
              marginRight: 10,
              top: 10,
              width: '40%',
            }}
          >
            <TouchableOpacity style={styles.btn3}>
              <Icon
                name="settings-outline"
                style={styles.icon2}
              />
              <View>
                <Text style={{ fontSize: 18 }}>App Setting </Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-evenly',
            marginTop: 10,
          }}
        >
          <View
            style={{
              marginRight: 10,
              top: 10,
              width: '40%',
            }}
          >
            <TouchableOpacity style={styles.btn3}>
              <Icon name="person-add-outline" style={styles.icon2} />
              <View>
                <Text style={{ fontSize: 18 }}>Manage </Text>
                <Text style={{ fontSize: 18 }}>Staff </Text>
              </View>
            </TouchableOpacity>
          </View>
          <View
            style={{
              justifyContent: 'flex-start',
              marginRight: 10,
              top: 10,
              width: '40%',
            }}
          >
            <TouchableOpacity style={styles.btn3}>
              <Icon
                name="document-text-outline"
                style={styles.icon2}
              />
              <View>
                <Text style={{ fontSize: 18 }}>Business </Text>
                <Text style={{ fontSize: 18 }}>Report </Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-evenly',
            marginTop: 10,
          }}
        >
          <View
            style={{
              marginRight: 10,
              top: 10,
              width: '40%',
            }}
          >
            <TouchableOpacity style={styles.btn3}>
              <MaterialCommunityIcons
                name="shield-check-outline"
                style={styles.icon2}
              />

              <View>
                <Text style={{ fontSize: 18 }}>Tax & Legal</Text>
              </View>
            </TouchableOpacity>
          </View>
          <View
            style={{
              justifyContent: 'flex-start',
              marginRight: 10,
              top: 10,
              width: '40%',
            }}
          >
            <TouchableOpacity style={styles.btn3}>
              <Icon
                name="headset-outline"
                style={styles.icon2}
              />
              <View>
                <Text style={{ fontSize: 18 }}>Help &</Text>
                <Text style={{ fontSize: 18 }}>Support </Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
        <View
          style={{
            paddingTop: 30,
            paddingHorizontal: 14,

            paddingBottom: 5,
          }}
        >
          <TouchableOpacity style={styles.a1}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Icon name="information-circle-outline" style={styles.icon4} />
              <Text style={styles.txt1}>About App</Text>
            </View>

            <Icon name="chevron-forward" size={25} color="#000" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.a1}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Icon name="document-text-outline" style={styles.icon4} />
              <Text style={styles.txt1}>Term & Condition</Text>
            </View>
            <Icon name="chevron-forward" color="#000" size={25} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.a1}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Icon name="gift-outline" style={styles.icon4} />
              <Text style={styles.txt1}> Invite Friend</Text>
            </View>
            <Icon name="chevron-forward" size={24} color="#000" />
          </TouchableOpacity>
        </View>

        <TouchableOpacity onPress={Logout} >
          <View style={styles.icon3}>
            <Text
              style={{
                fontSize: 20,
                fontStyle: 'Roboto',
                color: 'white',
              }}
            >
              Logout
            </Text>
          </View>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default Menu;

const styles = StyleSheet.create({
  main: {
    flex: 1,
  },
  icon3: {
    alignSelf: 'center',
    width: 'auto',
    justifyContent: 'center',
    alignItems: 'center',

    backgroundColor: '#f57979',
    padding: 15,
    borderRadius: 10,
    color: 'white',
    marginTop: 20,
  },
  a1: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '95%',
    alignSelf: 'center',
    marginTop: 10,
    paddingTop: 10,
    borderColor: 'rgba(0, 0, 0, 0.13)',
    paddingBottom: 10,
    backgroundColor: '#E3CFCA',
    borderRadius: 10,
    paddingRight: 10,
    paddingLeft: 10,
    borderWidth: 1,
  },
  card: {
    width: '92%',
    alignSelf: 'center',
    marginTop: 15,
    backgroundColor: '#F3A39A',
    borderRadius: 20,
    padding: 15,
    overflow: 'hidden',
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: 1,
    padding: 4,
  },

  image: {
    width: 75,
    height: 75,
    borderRadius: 40,
    borderWidth: 1,
  },

  txtdibibaa: {
    marginLeft: 12,
  },

  name: {
    fontSize: 24,
    fontWeight: '700',
  },

  location: {
    fontSize: 14,
    color: '#F5F5F5',
    marginTop: 2,
  },

  button: {
    marginTop: 12,
    backgroundColor: '#fff',
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },

  buttonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
  },

  gola: {
    right: -40,
    top: -20,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  btn4: {
    backgroundColor: '#f1f2f3',
    // flexDirection: 'row',
  },
  icon2: {
    fontSize: 24,
    marginRight: 10,
    color: '#8b0909',
    backgroundColor: '#f1dada',
    borderWidth: 0.7,
    borderColor: 'gray',
    padding: 8,
    borderRadius: 10,
  },
  btn3: {
    flexDirection: 'row',
    backgroundColor: 'white',
    marginTop: 10,
    marginLeft: 10,
    alignItems: 'center',
    borderRadius: 10,
    padding: 10,
  },
  txt1: {
    fontSize: 19,
    paddingLeft: 10,
    textAlign: 'center',
  },
  icon4: {
    backgroundColor: '#e2a495',
    fontSize: 25,
    padding: 6,
    borderRadius: 5,
    color: '#3d1c13',
    borderWidth: 0.4,
    borderColor: 'gray',
  },
});
