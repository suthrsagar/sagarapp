
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  Alert,
  Image,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { Base_url } from '../../service/config';
import { addCustomer } from '../../service/api/custumer';
import { getproduct } from '../../service/api/productapi';
import mystore from '../../Redux/store/mystore';
import { useSelector } from 'react-redux';

const AddCustomer = ({ navigation }) => {
  const [customerName, setCustomerName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const [quantity, setQuantity] = useState('1');
  const [paymentStatus, setPaymentStatus] = useState('Pending');
  const [paymentMethod, setPaymentMethod] = useState('Cash');
  const [paidAmount, setPaidAmount] = useState('');

  useEffect(() => {
    getproduct();
  }, []);

  const data = useSelector(state => state.Products.Products);

  const totalAmount = selectedProduct
    ? Number(selectedProduct.SellPrice || 0) *
    Number(quantity || 0)
    : 0;

  const remainingAmount =
    totalAmount - Number(paidAmount || 0);

  const selectProduct = product => {
    console.log('Selected Product:', product);
    setSelectedProduct(product);
    setQuantity('1');
    setPaidAmount(String(product.SellPrice || 0));
  };

  const Click = async () => {
    try {
      if (!customerName.trim()) {
        Alert.alert('Error', 'Enter Customer name');
        return;
      }

      if (!mobile.trim()) {
        Alert.alert('Error', 'Enter Customer Mobile number');
        return;
      }

      if (!address.trim()) {
        Alert.alert('Error', 'Enter Customer Address');
        return;
      }

      if (!city.trim()) {
        Alert.alert('Error', 'Enter Customer City ');
        return;
      }

      if (!pincode.trim()) {
        Alert.alert('Error', 'Enter Customer Pincode ');
        return;
      }

      if (!selectedProduct) {
        Alert.alert('Error', 'Selete Customer Product');
        return;
      }

      if (Number(quantity) <= 0) {
        Alert.alert('Error', 'Quantity greter then 0 ');
        return;
      }

      if (Number(paidAmount || 0) > totalAmount) {
        Alert.alert(
          'Error',
          'Paid amount greter then  total amount ',
        );
        return;
      }

      const customerData = {
        CustomerName: customerName.trim(),
        MobileNumber: mobile.trim(),
        Email: email.trim(),
        Address: address.trim(),
        City: city.trim(),
        Pincode: pincode.trim(),

        purchaseHistory: [
          {
            ProductID: selectedProduct._id,
            ProductName: selectedProduct.Name,
            Name: selectedProduct.Name,
            Quantity: Number(quantity),
            Price: Number(selectedProduct.SellPrice),
            TotalAmount: totalAmount,
            PaymentStatus: paymentStatus,
            PaymentMethod: paymentMethod,
            PurchaseDate: new Date().toLocaleDateString(),
          },
        ],
      };

      console.log(
        'FINAL CUSTOMER DATA:',
        JSON.stringify(customerData, null, 2),
      );

      const result = await addCustomer(customerData);

      console.log('ADD CUSTOMER RESPONSE:', result);

      Alert.alert(
        'Success',
        'Customer added successfully',
        [
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
          },
        ],
      );
    } catch (error) {
      console.log('ADD CUSTOMER ERROR:', error);

      Alert.alert(
        'Error',
        error.response?.data?.message ||
        'Customer add nahi hua',
      );
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>

        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}>
            <Ionicons
              name="arrow-back"
              size={34}
              color="#fff"
            />
          </TouchableOpacity>

          <View style={styles.headerText}>
            <Text style={styles.headerTitle}>
              Add Customer
            </Text>

            <Text style={styles.headerSubtitle}>
              Sagar store
            </Text>
          </View>

          <TouchableOpacity style={styles.headerIcon}>
            <Ionicons
              name="person-add-outline"
              size={31}
              color="#fff"
            />
          </TouchableOpacity>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>

          <View style={styles.card}>

            <View style={styles.infoHeader}>
              <View style={styles.infoIcon}>
                <Ionicons
                  name="people"
                  size={32}
                  color="#fff"
                />
              </View>

              <View>
                <Text style={styles.infoTitle}>
                  Customer Information
                </Text>

                <Text style={styles.infoSubtitle}>
                  Add new customer details
                </Text>
              </View>
            </View>

            <View style={styles.divider} />

            <Text style={styles.label}>
              Customer Name{' '}
              <Text style={styles.required}>*</Text>
            </Text>

            <View style={styles.inputBox}>
              <Ionicons
                name="person-outline"
                size={29}
                color="#ef4b48"
              />

              <TextInput
                style={styles.input}
                placeholder="Enter customer name"
                placeholderTextColor="#777"
                value={customerName}
                onChangeText={setCustomerName}
              />
            </View>

            <Text style={styles.label}>
              Mobile Number{' '}
              <Text style={styles.required}>*</Text>
            </Text>

            <View style={styles.inputBox}>
              <Ionicons
                name="call-outline"
                size={29}
                color="#ef4b48"
              />

              <TextInput
                style={styles.input}
                placeholder="Enter mobile number"
                placeholderTextColor="#777"
                keyboardType="phone-pad"
                maxLength={10}
                value={mobile}
                onChangeText={setMobile}
              />
            </View>

            <Text style={styles.label}>
              Email
            </Text>

            <View style={styles.inputBox}>
              <Ionicons
                name="mail-outline"
                size={29}
                color="#ef4b48"
              />

              <TextInput
                style={styles.input}
                placeholder="Enter email address"
                placeholderTextColor="#777"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
              />
            </View>

            <Text style={styles.label}>
              Address{' '}
              <Text style={styles.required}>*</Text>
            </Text>

            <View
              style={[
                styles.inputBox,
                styles.addressBox,
              ]}>

              <Ionicons
                name="location-outline"
                size={30}
                color="#ef4b48"
              />

              <TextInput
                style={[
                  styles.input,
                  styles.addressInput,
                ]}
                placeholder="Enter full address"
                placeholderTextColor="#777"
                multiline
                textAlignVertical="top"
                value={address}
                onChangeText={setAddress}
              />
            </View>

            <Text style={styles.label}>
              City{' '}
              <Text style={styles.required}>*</Text>
            </Text>

            <View style={styles.inputBox}>
              <Ionicons
                name="business-outline"
                size={29}
                color="#ef4b48"
              />

              <TextInput
                style={styles.input}
                placeholder="Enter city name"
                placeholderTextColor="#777"
                value={city}
                onChangeText={setCity}
              />
            </View>

            <Text style={styles.label}>
              Pincode{' '}
              <Text style={styles.required}>*</Text>
            </Text>

            <View style={styles.inputBox}>
              <Ionicons
                name="pricetag-outline"
                size={29}
                color="#ef4b48"
              />

              <TextInput
                style={styles.input}
                placeholder="Enter pincode"
                placeholderTextColor="#777"
                keyboardType="number-pad"
                maxLength={6}
                value={pincode}
                onChangeText={setPincode}
              />
            </View>

          </View>

          <View style={styles.purchaseCard}>

            <Text style={styles.purchaseTitle}>
              Purchase Details
            </Text>

            <Text style={styles.purchaseSubtitle}>
              Select the product purchased by customer
            </Text>

            <Text style={styles.productListTitle}>
              Available Products
            </Text>

            {data.length === 0 ? (
              <View style={styles.emptyProduct}>
                <Ionicons
                  name="cube-outline"
                  size={35}
                  color="#ef4b48"
                />

                <Text style={styles.emptyText}>
                  No products found
                </Text>
              </View>
            ) : (
              data.map(item => (

                <TouchableOpacity
                  key={item._id}
                  style={[
                    styles.productCard,
                    selectedProduct?._id === item._id &&
                    styles.productCardSelected,
                  ]}
                  onPress={() => selectProduct(item)}>

                  <View style={styles.productIcon}>
                    <Image
                      source={{ uri: item.ProductImage }}
                      style={{ height: 65, width: 65, borderRadius: 10 }}
                    />
                  </View>

                  <View style={styles.productInfo}>
                    <Text
                      style={[
                        styles.productName,
                        selectedProduct?._id === item._id &&
                        styles.selectedText,
                      ]}>
                      {item.Name || 'Unnamed Product'}
                    </Text>

                    <Text
                      style={[
                        styles.productDetail,
                        selectedProduct?._id === item._id &&
                        styles.selectedText,
                      ]}>
                      Category: {item.Category || 'N/A'}
                    </Text>

                    <Text
                      style={[
                        styles.productDetail,
                        selectedProduct?._id === item._id &&
                        styles.selectedText,
                      ]}>
                      Stock: {item.StockQuantity ?? 0}
                    </Text>

                    <Text
                      style={[
                        styles.productPrice,
                        selectedProduct?._id === item._id &&
                        styles.selectedText,
                      ]}>
                      ₹{item.SellPrice || 0}
                    </Text>
                  </View>

                  <View style={styles.selectIcon}>
                    <Ionicons
                      name={
                        selectedProduct?._id === item._id
                          ? 'checkmark-circle'
                          : 'ellipse-outline'
                      }
                      size={28}
                      color={
                        selectedProduct?._id === item._id
                          ? '#fff'
                          : '#aaa'
                      }
                    />

                  </View>
                </TouchableOpacity>

              ))
            )}

            {selectedProduct && (
              <View style={styles.selectedDetails}>

                <View style={styles.selectedHeader}>
                  <Ionicons
                    name="checkmark-circle"
                    size={24}
                    color="#ef4b48"
                  />

                  <Text style={styles.selectedTitle}>
                    Selected Product
                  </Text>
                </View>

                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>
                    Product
                  </Text>

                  <Text style={styles.detailValue}>
                    {selectedProduct.ProductName}
                  </Text>
                </View>

                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>
                    Price
                  </Text>

                  <Text style={styles.detailValue}>
                    ₹{selectedProduct.SellPrice || 0}
                  </Text>
                </View>

                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>
                    Product ID
                  </Text>

                  <Text
                    style={styles.productId}
                    numberOfLines={1}>
                    {selectedProduct._id}
                  </Text>
                </View>

              </View>
            )}

            <Text style={styles.purchaseLabel}>
              Quantity
            </Text>

            <View style={styles.smallInputBox}>
              <TextInput
                style={styles.smallInput}
                keyboardType="number-pad"
                value={quantity}
                onChangeText={setQuantity}
                placeholder="Enter quantity"
                placeholderTextColor="#777"
              />
            </View>

            <Text style={styles.purchaseLabel}>
              Payment Status
            </Text>

            <View style={styles.paymentRow}>
              {['Paid', 'Pending',].map(status => (
                <TouchableOpacity
                  key={status}
                  style={[
                    styles.paymentButton,
                    paymentStatus === status &&
                    styles.paymentButtonActive,
                  ]}
                  onPress={() =>
                    setPaymentStatus(status)
                  }>

                  <Text
                    style={[
                      styles.paymentText,
                      paymentStatus === status &&
                      styles.paymentTextActive,
                    ]}>
                    {status}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.purchaseLabel}>
              Payment Method
            </Text>

            <View style={styles.paymentRow}>
              {['Cash', 'UPI', 'Card', 'Other'].map(method => (
                <TouchableOpacity
                  key={method}
                  style={[
                    styles.paymentButton,
                    paymentMethod === method &&
                    styles.paymentButtonActive,
                  ]}
                  onPress={() =>
                    setPaymentMethod(method)
                  }>

                  <Text
                    style={[
                      styles.paymentText,
                      paymentMethod === method &&
                      styles.paymentTextActive,
                    ]}>
                    {method}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.purchaseLabel}>
              Paid Amount
            </Text>

            <View style={styles.smallInputBox}>
              <Text style={styles.rupeeText}>
                ₹
              </Text>
              <TextInput
                style={styles.smallInput}
                keyboardType="number-pad"
                value={paidAmount}
                onChangeText={setPaidAmount}
                placeholder="Enter paid amount"
                placeholderTextColor="#777"
              />


            </View>

            <View style={styles.amountBox}>

              <View>
                <Text style={styles.amountLabel}>
                  Total Amount
                </Text>

                <Text style={styles.amountValue}>
                  ₹{totalAmount}
                </Text>
              </View>

              <View>
                <Text style={styles.amountLabel}>
                  Pending Amount
                </Text>

                <Text style={styles.remainingValue}>
                  ₹
                  {remainingAmount < 0
                    ? 0
                    : remainingAmount}
                </Text>
              </View>

            </View>

          </View>

          <View style={styles.noteBox}>

            <View style={styles.noteIcon}>
              <Ionicons
                name="shield-checkmark-outline"
                size={30}
                color="#ef4b48"
              />
            </View>

            <View style={styles.noteTextBox}>
              <Text style={styles.noteTitle}>
                Note
              </Text>

              <Text style={styles.noteSubtitle}>
                Customer data will be saved securely
              </Text>
            </View>

          </View>

          <TouchableOpacity
            style={styles.saveButton}
            onPress={Click}>

            <Ionicons
              name="save-outline"
              size={29}
              color="#fff"
            />

            <Text style={styles.saveText}>
              Save Customer
            </Text>

          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cancelButton}
            onPress={() => navigation.goBack()}>

            <Text style={styles.cancelText}>
              Cancel
            </Text>

          </TouchableOpacity>

        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#ef4b48',
  },

  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  header: {
    height: 115,
    backgroundColor: '#ef4b48',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
  },

  backButton: {
    width: 42,
    height: 42,
    justifyContent: 'center',
    alignItems: 'center',
  },

  headerText: {
    flex: 1,
    marginLeft: 8,
  },

  headerTitle: {
    color: '#fff',
    fontSize: 25,
    fontWeight: '700',
  },

  headerSubtitle: {
    color: '#fff',
    fontSize: 16,
    marginTop: 2,
  },

  headerIcon: {
    width: 45,
    height: 45,
    justifyContent: 'center',
    alignItems: 'center',
  },

  scrollContent: {
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 25,
  },

  card: {
    borderWidth: 1,
    borderColor: '#f1dddd',
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingTop: 20,
    paddingBottom: 18,
    backgroundColor: '#fff',
  },

  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  infoIcon: {
    width: 58,
    height: 58,
    borderRadius: 30,
    backgroundColor: '#f46b68',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },

  infoTitle: {
    fontSize: 21,
    fontWeight: '700',
    color: '#242424',
  },

  infoSubtitle: {
    fontSize: 15,
    color: '#666',
    marginTop: 3,
  },

  divider: {
    height: 1,
    backgroundColor: '#f3dddd',
    marginVertical: 18,
  },

  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#252525',
    marginBottom: 8,
    marginTop: 5,
  },

  required: {
    color: '#ef3e3e',
  },

  inputBox: {
    height: 58,
    borderWidth: 1,
    borderColor: '#dedede',
    borderRadius: 13,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginBottom: 13,
    backgroundColor: '#fff',
  },

  input: {
    flex: 1,
    height: 56,
    fontSize: 16,
    color: '#222',
    marginLeft: 12,
    paddingVertical: 0,
  },

  addressBox: {
    height: 95,
    alignItems: 'flex-start',
    paddingTop: 13,
  },

  addressInput: {
    height: 75,
    paddingTop: 0,
  },

  purchaseCard: {
    borderWidth: 1,
    borderColor: '#f1dddd',
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingTop: 20,
    paddingBottom: 18,
    backgroundColor: '#fff',
    marginTop: 18,
  },

  purchaseTitle: {
    fontSize: 21,
    fontWeight: '700',
    color: '#242424',
  },

  purchaseSubtitle: {
    fontSize: 15,
    color: '#666',
    marginTop: 3,
    marginBottom: 18,
  },

  productListTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    marginBottom: 10,
  },

  emptyProduct: {
    minHeight: 100,
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
  },

  emptyText: {
    fontSize: 15,
    color: '#777',
    marginTop: 5,
  },

  productCard: {
    minHeight: 100,
    borderWidth: 1,
    borderColor: '#dedede',
    borderRadius: 15,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    backgroundColor: '#fff',
  },

  productCardSelected: {
    backgroundColor: '#fff2f1',
    borderColor: '#ef4b48',
    borderWidth: 2,
  },

  productIcon: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: '#fff1f0',
    justifyContent: 'center',
    alignItems: 'center',
  },

  productInfo: {
    flex: 1,
    marginLeft: 12,
  },

  productName: {
    fontSize: 17,
    fontWeight: '700',
    color: '#252525',
  },

  productDetail: {
    fontSize: 13,
    color: '#666',
    marginTop: 3,
  },

  productPrice: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ef4b48',
    marginTop: 5,
  },

  selectedText: {
    color: '#ef4b48',
  },

  selectIcon: {
    marginLeft: 8,
  },

  selectedDetails: {
    backgroundColor: '#fff5f4',
    borderWidth: 1,
    borderColor: '#ffd4d3',
    borderRadius: 15,
    padding: 14,
    marginTop: 5,
    marginBottom: 8,
  },

  selectedHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },

  selectedTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#333',
    marginLeft: 8,
  },

  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
  },

  detailLabel: {
    fontSize: 14,
    color: '#666',
  },

  detailValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#333',
    maxWidth: '65%',
    textAlign: 'right',
  },

  productId: {
    fontSize: 11,
    color: '#777',
    maxWidth: '65%',
  },

  purchaseLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#252525',
    marginTop: 10,
    marginBottom: 8,
  },

  smallInputBox: {
    height: 52,
    borderWidth: 1,
    borderColor: '#dedede',
    borderRadius: 13,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
  },

  smallInput: {
    flex: 1,
    fontSize: 16,
    color: '#222',
  },

  rupeeText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ef4b48',
    marginRight: 5,
  },

  paymentRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },

  paymentButton: {
    paddingHorizontal: 15,
    paddingVertical: 9,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#ffd4d3',
    backgroundColor: '#fff5f4',
  },

  paymentButtonActive: {
    backgroundColor: '#ef4b48',
    borderColor: '#ef4b48',
  },

  paymentText: {
    color: '#ef4b48',
    fontSize: 14,
    fontWeight: '600',
  },

  paymentTextActive: {
    color: '#fff',
  },

  amountBox: {
    backgroundColor: '#fff5f4',
    borderRadius: 14,
    marginTop: 18,
    padding: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  amountLabel: {
    fontSize: 14,
    color: '#666',
  },

  amountValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#ef4b48',
    marginTop: 3,
  },

  remainingValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
    marginTop: 3,
  },

  noteBox: {
    minHeight: 82,
    borderRadius: 17,
    backgroundColor: '#fff5f4',
    marginTop: 18,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
  },

  noteIcon: {
    width: 48,
    height: 48,
    borderRadius: 25,
    backgroundColor: '#fff0ef',
    justifyContent: 'center',
    alignItems: 'center',
  },

  noteTextBox: {
    marginLeft: 13,
    flex: 1,
  },

  noteTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#252525',
  },

  noteSubtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 3,
  },

  saveButton: {
    height: 58,
    borderRadius: 14,
    backgroundColor: '#ef4b48',
    marginTop: 18,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },

  saveText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
    marginLeft: 12,
  },

  cancelButton: {
    height: 56,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: '#ef4b48',
    marginTop: 12,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },

  cancelText: {
    color: '#ef4b48',
    fontSize: 18,
    fontWeight: '700',
  },
});

export default AddCustomer;

