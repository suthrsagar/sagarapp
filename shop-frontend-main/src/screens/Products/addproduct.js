
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  ScrollView,
  TextInput,
  Alert,
  ActivityIndicator,
  PermissionsAndroid,
  Platform,
} from 'react-native';

import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { Picker } from '@react-native-picker/picker';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { Base_url } from '../../service/config';

const AddProduct = ({ navigation }) => {
  const [product, setproduct] = useState('');
  const [sell, setsell] = useState('');
  const [cost, setcost] = useState('');
  const [stock, setstock] = useState('');
  const [code, setcode] = useState('');
  const [unit, setunit] = useState('');
  const [category, setCategory] = useState('');
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const requestCameraPermission = async () => {
    if (Platform.OS !== 'android') {
      return true;
    }

    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.CAMERA,
        {
          title: 'Camera Permission',
          message: 'This app needs camera permission to take product photos.',
          buttonPositive: 'Allow',
          buttonNegative: 'Cancel',
        },
      );

      return granted === PermissionsAndroid.RESULTS.GRANTED;
    } catch (error) {
      console.log('CAMERA PERMISSION ERROR:', error);
      return false;
    }
  };

  const openCamera = async () => {
    const permission = await requestCameraPermission();

    if (!permission) {
      Alert.alert(
        'Permission Required',
        'Camera permission is required to take product photo.',
      );
      return;
    }

    launchCamera(
      {
        mediaType: 'photo',
        quality: 0.8,
        cameraType: 'back',
        saveToPhotos: false,
      },
      response => {
        if (response.didCancel) {
          return;
        }

        if (response.errorCode) {
          Alert.alert(
            'Camera Error',
            response.errorMessage || 'Unable to open camera.',
          );
          return;
        }

        if (response.assets && response.assets.length > 0) {
          setImage(response.assets[0]);
        }
      },
    );
  };

  const openGallery = () => {
    launchImageLibrary(
      {
        mediaType: 'photo',
        quality: 0.8,
        selectionLimit: 1,
      },
      response => {
        if (response.didCancel) {
          return;
        }

        if (response.errorCode) {
          Alert.alert(
            'Gallery Error',
            response.errorMessage || 'Unable to select image.',
          );
          return;
        }

        if (response.assets && response.assets.length > 0) {
          setImage(response.assets[0]);
        }
      },
    );
  };

  const selectImage = () => {
    Alert.alert('Product Image', 'Choose image source', [
      {
        text: 'Camera',
        onPress: openCamera,
      },
      {
        text: 'Gallery',
        onPress: openGallery,
      },
      {
        text: 'Cancel',
        style: 'cancel',
      },
    ]);
  };

  const removeImage = () => {
    Alert.alert('Remove Image', 'Do you want to remove this product image?', [
      {
        text: 'Cancel',
        style: 'cancel',
      },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: () => setImage(null),
      },
    ]);
  };

  const suthar = async () => {
    if (!product || !sell || !cost || !stock || !category || !unit) {
      Alert.alert('Required', 'Please fill all required fields.');
      return;
    }

    try {
      setLoading(true);

      const token = await AsyncStorage.getItem('token');

      if (!token) {
        Alert.alert('Error', 'Login token nahi mila');
        return;
      }

      const formData = new FormData();

      formData.append('Name', product);
      formData.append('Category', category);
      formData.append('SellPrice', sell);
      formData.append('CostPrice', cost);
      formData.append('StockQuantity', stock);
      formData.append('Unit', unit);
      formData.append('HSN', code);

      if (image?.uri) {
        formData.append('image', {
          uri: image.uri,
          type: image.type || 'image/jpeg',
          name: image.fileName || `product_${Date.now()}.jpg`,
        });
      }

      const res = await axios.post(
        Base_url + '/Product/enter',
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data',
          },
        },
      );

      console.log('ADD PRODUCT RESPONSE:', res.data);

      if (res.data?.success) {
        Alert.alert('Success', 'Product added successfully.');

        setproduct('');
        setsell('');
        setcost('');
        setstock('');
        setcode('');
        setunit('');
        setCategory('');
        setImage(null);

        navigation.navigate('Main');
      }
    } catch (err) {
      console.log(
        'ADD PRODUCT ERROR:',
        err.response?.data || err.message,
      );

      Alert.alert(
        'Error',
        err.response?.data?.message || 'Something went wrong.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <View style={styles.container}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}>
          <Ionicons
            name="chevron-back"
            size={28}
            color="#EF4444"
          />
        </TouchableOpacity>

        <View style={styles.textContainer}>
          <Text style={styles.title}>
            <Text style={{ color: '#EF4444' }}>Add</Text> New Product
          </Text>

          <Text style={styles.subTitle}>
            Fill product details to add in your inventory
          </Text>
        </View>

        <Image
          source={require('../../image/addbeg.png')}
          style={styles.image}
          resizeMode="contain"
        />
      </View>

      <ScrollView
        style={styles.secondpart}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 100,
          paddingTop: 20,
        }}>
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons
              name="bag-outline"
              style={styles.icon1}
              color="#ee3e3e"
            />

            <Text style={styles.sectionTitle}>
              Product Information
            </Text>
          </View>

          <Text style={styles.label}>Product Name *</Text>

          <View style={styles.inputview}>
            <Ionicons
              name="cube-outline"
              style={styles.inputiocn}
            />

            <TextInput
              placeholder="Enter Product Name"
              value={product}
              placeholderTextColor="#000"
              onChangeText={setproduct}
              style={styles.inputbox1}
            />
          </View>

          <Text style={styles.label}>Category *</Text>

          <View style={styles.cet}>
            <Ionicons
              name="bag-outline"
              style={styles.icon2}
            />

            <Picker
              selectedValue={category}
              onValueChange={setCategory}
              style={styles.picker}>
              <Picker.Item
                label="Select Category"
                value=""
              />
              <Picker.Item
                label="Electronics"
                value="electronics"
              />
              <Picker.Item
                label="Clothing"
                value="clothing"
              />
              <Picker.Item
                label="Groceries"
                value="groceries"
              />
              <Picker.Item
                label="Stationery"
                value="stationery"
              />
            </Picker>
          </View>

          <Text style={styles.label}>HSN / SKU</Text>

          <View style={styles.inputview}>
            <Ionicons
              name="pricetag-outline"
              style={styles.inputiocn}
            />

            <TextInput
              placeholder="Enter HSN Code"
              value={code}
              onChangeText={setcode}
              style={styles.inputbox1}
              placeholderTextColor="#000"
            />
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons
              name="currency-inr"
              style={styles.icon1}
              color="#ee3e3e"
            />

            <Text style={styles.sectionTitle}>
              Pricing & Stock
            </Text>
          </View>

          <View style={styles.sagar}>
            <View style={styles.halfWidth}>
              <Text>Sell Price *</Text>

              <View style={styles.price}>
                <MaterialCommunityIcons
                  name="currency-inr"
                  size={22}
                />

                <TextInput
                  placeholder="Selling price"
                  value={sell}
                  keyboardType="numeric"
                  onChangeText={setsell}
                  style={styles.priceInput}
                  placeholderTextColor="#000"
                />
              </View>
            </View>

            <View style={styles.halfWidth}>
              <Text>Cost Price *</Text>

              <View style={styles.price}>
                <MaterialCommunityIcons
                  name="currency-inr"
                  size={22}
                />

                <TextInput
                  placeholder="Cost price"
                  value={cost}
                  keyboardType="numeric"
                  onChangeText={setcost}
                  style={styles.priceInput}
                  placeholderTextColor="#000"
                />
              </View>
            </View>
          </View>

          <View style={styles.sagar}>
            <View style={styles.halfWidth}>
              <Text>Stock *</Text>

              <View style={styles.price}>
                <MaterialCommunityIcons
                  name="cube-outline"
                  size={22}
                />

                <TextInput
                  placeholder="Enter stock"
                  value={stock}
                  keyboardType="numeric"
                  onChangeText={setstock}
                  style={styles.priceInput}
                  placeholderTextColor="#000"
                />
              </View>
            </View>

            <View style={styles.halfWidth}>
              <Text>Unit *</Text>

              <View style={styles.price}>
                <Picker
                  selectedValue={unit}
                  onValueChange={setunit}
                  style={styles.picker}>
                  <Picker.Item
                    label="Select Unit"
                    value=""
                  />
                  <Picker.Item
                    label="Pcs"
                    value="Pcs"
                  />
                  <Picker.Item
                    label="Kg"
                    value="Kg"
                  />
                  <Picker.Item
                    label="Gram"
                    value="Gram"
                  />
                  <Picker.Item
                    label="Ltr"
                    value="Ltr"
                  />
                </Picker>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons
              name="image-outline"
              style={styles.icon1}
              color="#ee3e3e"
            />

            <Text style={styles.sectionTitle}>
              Product Image
            </Text>
          </View>

          {image ? (
            <View style={styles.previewContainer}>
              <Image
                source={{ uri: image.uri }}
                style={styles.previewImage}
              />

              <TouchableOpacity
                style={styles.removeButton}
                onPress={removeImage}>
                <Ionicons
                  name="close"
                  size={22}
                  color="#fff"
                />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.changeButton}
                onPress={selectImage}>
                <Ionicons
                  name="camera-outline"
                  size={20}
                  color="#fff"
                />

                <Text style={styles.changeText}>
                  Change Image
                </Text>
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity
              style={styles.uplodebox}
              onPress={selectImage}
              activeOpacity={0.8}>
              <Ionicons
                name="cloud-upload-outline"
                size={60}
                color="#ee3e3e"
              />

              <Text style={styles.uploadTitle}>
                Upload Product Image
              </Text>

              <Text style={styles.uploadSubTitle}>
                Tap to choose Camera or Gallery
              </Text>

              <View style={styles.imageOptions}>
                <View style={styles.option}>
                  <Ionicons
                    name="camera-outline"
                    size={22}
                    color="#ee3e3e"
                  />

                  <Text style={styles.optionText}>
                    Camera
                  </Text>
                </View>

                <View style={styles.option}>
                  <Ionicons
                    name="images-outline"
                    size={22}
                    color="#ee3e3e"
                  />

                  <Text style={styles.optionText}>
                    Gallery
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          )}
        </View>

        <TouchableOpacity
          style={styles.save1}
          onPress={suthar}
          disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <>
              <Ionicons
                name="save-outline"
                size={22}
                color="#fff"
              />

              <Text style={styles.saveText}>
                Save Product
              </Text>
            </>
          )}
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default AddProduct;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
    marginBottom: 20,
    height: 160,
    backgroundColor: '#fff',
  },

  backBtn: {
    width: 52,
    height: 52,
    borderRadius: 15,
    backgroundColor: '#FFF2F2',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
  },

  textContainer: {
    flex: 1,
    marginHorizontal: 15,
  },

  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#222',
  },

  subTitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },

  image: {
    width: 80,
    height: 80,
  },

  secondpart: {
    flex: 1,
    width: '92%',
    alignSelf: 'center',
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingHorizontal: 18,
    elevation: 4,
    marginBottom: 15,
  },

  section: {
    marginBottom: 28,
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#ee3e3e',
  },

  icon1: {
    fontSize: 20,
    backgroundColor: '#FFEAEA',
    padding: 8,
    borderRadius: 50,
    marginRight: 12,
  },

  icon2: {
    fontSize: 20,
    color: '#555',
    marginLeft: 10,
    marginRight: 8,
  },

  label: {
    fontSize: 16,
    color: '#333',
    marginBottom: 8,
    marginTop: 15,
    fontWeight: '500',
  },

  inputview: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#070707',
    borderRadius: 10,
    height: 55,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
  },

  inputbox1: {
    flex: 1,
    fontSize: 16,
    color: '#000',
  },

  inputiocn: {
    fontSize: 20,
    color: '#666',
    marginRight: 10,
  },

  cet: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 10,
    backgroundColor: '#fff',
  },

  picker: {
    flex: 1,
    color: '#000',
  },

  sagar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 18,
  },

  halfWidth: {
    width: '48%',
  },

  price: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#141414',
    borderRadius: 10,
    height: 55,
    paddingHorizontal: 10,
    marginTop: 8,
    backgroundColor: '#fff',
  },

  priceInput: {
    flex: 1,
    fontSize: 16,
    color: '#000',
  },

  uplodebox: {
    height: 240,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#ee3e3e',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF8F8',
  },

  uploadTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginTop: 12,
  },

  uploadSubTitle: {
    fontSize: 15,
    color: '#777',
    marginTop: 5,
  },

  imageOptions: {
    flexDirection: 'row',
    marginTop: 15,
    gap: 20,
  },

  option: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFEAEA',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
  },

  optionText: {
    marginLeft: 5,
    color: '#ee3e3e',
    fontWeight: '600',
  },

  previewContainer: {
    height: 260,
    borderRadius: 15,
    overflow: 'hidden',
    backgroundColor: '#FFF8F8',
    borderWidth: 1,
    borderColor: '#ee3e3e',
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },

  previewImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },

  removeButton: {
    position: 'absolute',
    right: 10,
    top: 10,
    width: 38,
    height: 38,
    borderRadius: 20,
    backgroundColor: '#ee3e3e',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
  },

  changeButton: {
    position: 'absolute',
    bottom: 10,
    left: 10,
    right: 10,
    height: 45,
    borderRadius: 10,
    backgroundColor: '#ee3e3e',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },

  changeText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },

  save1: {
    backgroundColor: '#ee3e3e',
    height: 55,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 30,
    elevation: 3,
  },

  saveText: {
    color: '#fff',
    marginLeft: 10,
    fontSize: 18,
    fontWeight: '600',
  },
});
