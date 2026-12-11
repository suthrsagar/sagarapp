import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  Platform,
  Modal,
  FlatList,
} from 'react-native';
import React, { useState, useEffect } from 'react';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Picker } from '@react-native-picker/picker';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import theme from '../../theam/theam.js';
import { createBill } from '../../service/api/billapi.js';
import { showCustomer } from '../../service/api/custumer';
import { getproduct } from '../../service/api/productapi';

const CreateBill = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const Customerdata = useSelector((state) => state.Custumers.Custumers) || [];
  const Productdata = useSelector((state) => state.Products.Products) || [];

  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [seletetedproduct, setseletetedproduct] = useState(null);
  const [Quantity, setQuantity] = useState(1);
  const [paid, setpaid] = useState();
  const [paymentMethod, setPaymentMethod] = useState('Cash');
  const [loading, setLoading] = useState(false);
  const [imgError, setImgError] = useState(false);

  const [customerModalVisible, setCustomerModalVisible] = useState(false);
  const [productModalVisible, setProductModalVisible] = useState(false);
  const [customerSearch, setCustomerSearch] = useState('');
  const [productSearch, setProductSearch] = useState('');

  useEffect(() => {
    showCustomer();
    getproduct();
  }, []);

  const totalAmount = Number(seletetedproduct?.SellPrice || 0) * Quantity;
  const remainingAmount = Math.max(totalAmount - Number(paid || 0), 0);
  const paymentStatus =
    Number(paid || 0) === 0
      ? 'Pending'
      : Number(paid || 0) >= totalAmount
        ? 'Paid'
        : 'Partial';

  const handleProductSelect = (product) => {
    setseletetedproduct(product);
    setQuantity(1);
    setImgError(false);
    setProductModalVisible(false);
  };

  const handleCustomerSelect = (customer) => {
    setSelectedCustomer(customer);
    setCustomerModalVisible(false);
  };

  const increaseQuantity = () => {
    setQuantity((prev) => (Number(prev) || 0) + 1);
  };

  const decreaseQuantity = () => {
    setQuantity((prev) => Math.max(1, (Number(prev) || 1) - 1));
  };

  const handleQuickPayFull = () => {
    setpaid(String(totalAmount));
  };

  const handleCreateBill = async () => {
    if (!selectedCustomer) {
      Alert.alert('Validation Error', 'Please select a customer');
      return;
    }
    if (!seletetedproduct) {
      Alert.alert('Validation Error', 'Please select a product');
      return;
    }
    if (!Quantity || Number(Quantity) < 1) {
      Alert.alert('Validation Error', 'Quantity must be at least 1');
      return;
    }

    const billData = {
      CustomerID: selectedCustomer._id,
      CustomerName: selectedCustomer.CustomerName,
      ProductID: seletetedproduct._id,
      ProductName: seletetedproduct.Name,
      Quantity: Quantity,
      SellPrice: Number(seletetedproduct.SellPrice),
      TotalPrice: totalAmount,
      PaidAmount: Number(paid || 0),
      RemainingAmount: remainingAmount,
      Status: paymentStatus,
      Method: paymentMethod,
    };

    try {
      setLoading(true);
      const res = await createBill(billData);
      if (res) {
        Alert.alert('Success', 'Bill created successfully', [
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
          },
        ]);
      }
    } catch (err) {
      Alert.alert('Error', err.response?.data?.message || err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const filteredCustomers = Customerdata.filter((c) => {
    const term = customerSearch.toLowerCase();
    const name = (c.CustomerName || '').toLowerCase();
    const mobile = String(c.MobileNumber || '');
    return name.includes(term) || mobile.includes(term);
  });

  const filteredProducts = Productdata.filter((p) => {
    const term = productSearch.toLowerCase();
    const name = (p.Name || '').toLowerCase();
    const cat = (p.Category || '').toLowerCase();
    return name.includes(term) || cat.includes(term);
  });

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="chevron-back" size={26} color="#fff" />
        </TouchableOpacity>
        <View style={styles.headerTextContainer}>
          <Text style={styles.headerTitle}>Create Bill</Text>
          <Text style={styles.headerSubtitle}>Generate new customer invoice</Text>
        </View>
        <View style={styles.headerIconBadge}>
          <Ionicons name="receipt-outline" size={22} color="#fff" />
        </View>
      </View>

      <ScrollView
        style={styles.scrollArea}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.cardHeaderIcon}>
              <Ionicons name="person-outline" size={18} color="#e74c3c" />
            </View>
            <Text style={styles.cardHeaderTitle}>Customer Details</Text>
          </View>

          {selectedCustomer ? (
            <View style={styles.selectedCustomerCard}>
              <View style={styles.customerAvatarCircle}>
                <Text style={styles.customerAvatarText}>
                  {(selectedCustomer.CustomerName || 'C').charAt(0).toUpperCase()}
                </Text>
              </View>
              <View style={styles.customerDetailsCol}>
                <Text style={styles.customerNameBold}>{selectedCustomer.CustomerName}</Text>
                <View style={styles.customerMetaRow}>
                  <Ionicons name="call-outline" size={13} color="#666" />
                  <Text style={styles.customerMetaText}>
                    {selectedCustomer.MobileNumber || 'No mobile'}
                  </Text>
                </View>
                {selectedCustomer.City ? (
                  <View style={styles.customerMetaRow}>
                    <Ionicons name="location-outline" size={13} color="#666" />
                    <Text style={styles.customerMetaText}>{selectedCustomer.City}</Text>
                  </View>
                ) : null}
              </View>
              <TouchableOpacity
                style={styles.changeSelectorBtn}
                onPress={() => setCustomerModalVisible(true)}
              >
                <Ionicons name="swap-horizontal" size={16} color="#e74c3c" />
                <Text style={styles.changeSelectorBtnText}>Change</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity
              style={styles.selectTriggerBtn}
              onPress={() => setCustomerModalVisible(true)}
            >
              <View style={styles.selectTriggerLeft}>
                <View style={styles.selectTriggerIcon}>
                  <Ionicons name="person-add-outline" size={20} color="#e74c3c" />
                </View>
                <View>
                  <Text style={styles.selectTriggerTitle}>Select Customer *</Text>
                  <Text style={styles.selectTriggerSubtitle}>Tap to choose from customer list</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#999" />
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.cardHeaderIcon}>
              <Ionicons name="cube-outline" size={18} color="#e74c3c" />
            </View>
            <Text style={styles.cardHeaderTitle}>Product Details</Text>
          </View>

          {seletetedproduct ? (
            <View style={styles.selectedProductCard}>
              <Image
                source={
                  !imgError && seletetedproduct.ProductImage
                    ? { uri: seletetedproduct.ProductImage }
                    : require('../../image/product.png')
                }
                onError={() => setImgError(true)}
                style={styles.selectedProductImage}
                resizeMode="cover"
              />
              <View style={styles.selectedProductMeta}>
                <Text style={styles.selectedProductTitle} numberOfLines={2}>
                  {seletetedproduct.Name}
                </Text>
                <View style={styles.productTagRow}>
                  {seletetedproduct.Category ? (
                    <Text style={styles.categoryBadgeText}>
                      {seletetedproduct.Category}
                    </Text>
                  ) : null}
                  <Text style={styles.stockBadgeText}>
                    Stock: {seletetedproduct.StockQuantity || '0'}
                  </Text>
                </View>
                <Text style={styles.selectedPriceText}>
                  ₹ {Number(seletetedproduct.SellPrice || 0)} / {seletetedproduct.Unit || 'unit'}
                </Text>
              </View>
              <TouchableOpacity
                style={styles.changeSelectorBtn}
                onPress={() => setProductModalVisible(true)}
              >
                <Ionicons name="swap-horizontal" size={16} color="#e74c3c" />
                <Text style={styles.changeSelectorBtnText}>Change</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity
              style={styles.selectTriggerBtn}
              onPress={() => setProductModalVisible(true)}
            >
              <View style={styles.selectTriggerLeft}>
                <View style={styles.selectTriggerIcon}>
                  <Ionicons name="cart-outline" size={20} color="#e74c3c" />
                </View>
                <View>
                  <Text style={styles.selectTriggerTitle}>Select Product *</Text>
                  <Text style={styles.selectTriggerSubtitle}>Tap to choose product from inventory</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#999" />
            </TouchableOpacity>
          )}

          <View style={styles.quantitySection}>
            <Text style={styles.sectionSubLabel}>Quantity & Total</Text>
            <View style={styles.quantityRow}>
              <View style={styles.stepperContainer}>
                <TouchableOpacity
                  style={[styles.stepperBtn, Quantity <= 1 && styles.stepperBtnDisabled]}
                  onPress={decreaseQuantity}
                  disabled={Quantity <= 1}
                >
                  <Ionicons name="remove" size={20} color={Quantity <= 1 ? '#ccc' : '#222'} />
                </TouchableOpacity>
                <Text style={styles.quantityValueText}>{Quantity}</Text>
                <TouchableOpacity style={styles.stepperBtn} onPress={increaseQuantity}>
                  <Ionicons name="add" size={20} color="#222" />
                </TouchableOpacity>
              </View>
              <View style={styles.subtotalBox}>
                <Text style={styles.subtotalLabel}>Item Total</Text>
                <Text style={styles.subtotalValue}>₹ {totalAmount}</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.cardHeaderIcon}>
              <Ionicons name="card-outline" size={18} color="#e74c3c" />
            </View>
            <Text style={styles.cardHeaderTitle}>Payment Details</Text>
          </View>

          <View style={styles.inputGroup}>
            <View style={styles.labelWithAction}>
              <Text style={styles.inputLabel}>Paid Amount (₹)</Text>
              {totalAmount > 0 ? (
                <TouchableOpacity onPress={handleQuickPayFull}>
                  <Text style={styles.quickPayText}>Full Pay</Text>
                </TouchableOpacity>
              ) : null}
            </View>
            <View style={styles.textInputWrapper}>
              <Text style={styles.currencyPrefix}>₹</Text>
              <TextInput
                style={styles.textInput}
                placeholder="0"
                placeholderTextColor="#999"
                value={paid !== undefined ? String(paid) : ''}
                onChangeText={(val) => setpaid(val)}
                keyboardType="numeric"
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Payment Method</Text>
            <View style={styles.methodPillRow}>
              {['Cash', 'UPI', 'Card', 'Other'].map((method) => {
                const isActive = paymentMethod === method;
                return (
                  <TouchableOpacity
                    key={method}
                    style={[styles.methodPill, isActive && styles.methodPillActive]}
                    onPress={() => setPaymentMethod(method)}
                  >
                    <Ionicons
                      name={
                        method === 'Cash'
                          ? 'cash-outline'
                          : method === 'UPI'
                          ? 'phone-portrait-outline'
                          : method === 'Card'
                          ? 'card-outline'
                          : 'wallet-outline'
                      }
                      size={16}
                      color={isActive ? '#fff' : '#555'}
                      style={{ marginRight: 4 }}
                    />
                    <Text style={[styles.methodPillText, isActive && styles.methodPillTextActive]}>
                      {method}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </View>

        <View style={styles.summaryCard}>
          <Text style={styles.summaryHeaderTitle}>Bill Summary</Text>
          <View style={styles.summaryDivider} />

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Total Amount</Text>
            <Text style={styles.summaryHighlightPrice}>₹ {totalAmount}</Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Paid Amount</Text>
            <Text style={styles.summaryPaidValue}>₹ {Number(paid || 0)}</Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Remaining Amount</Text>
            <Text style={[styles.summaryRemainingValue, remainingAmount > 0 && styles.remainingAlert]}>
              ₹ {remainingAmount}
            </Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Payment Status</Text>
            <View
              style={[
                styles.statusBadgeContainer,
                paymentStatus === 'Paid'
                  ? styles.statusPaid
                  : paymentStatus === 'Partial'
                  ? styles.statusPartial
                  : styles.statusPending,
              ]}
            >
              <Text
                style={[
                  styles.statusBadgeText,
                  paymentStatus === 'Paid'
                    ? styles.statusPaidText
                    : paymentStatus === 'Partial'
                    ? styles.statusPartialText
                    : styles.statusPendingText,
                ]}
              >
                {paymentStatus}
              </Text>
            </View>
          </View>
        </View>

        <TouchableOpacity
          style={[styles.createBillButton, loading && styles.buttonDisabled]}
          onPress={handleCreateBill}
          disabled={loading}
          activeOpacity={0.8}
        >
          {loading ? (
            <ActivityIndicator color="#fff" size="small" />
          ) : (
            <View style={styles.buttonInner}>
              <Ionicons name="checkmark-circle-outline" size={22} color="#fff" style={{ marginRight: 8 }} />
              <Text style={styles.createBillButtonText}>Create Bill</Text>
            </View>
          )}
        </TouchableOpacity>
      </ScrollView>

      <Modal
        visible={customerModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setCustomerModalVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeaderRow}>
              <View>
                <Text style={styles.modalSheetTitle}>Select Customer</Text>
                <Text style={styles.modalSheetSubtitle}>
                  {filteredCustomers.length} customer(s) available
                </Text>
              </View>
              <TouchableOpacity
                style={styles.modalCloseBtn}
                onPress={() => setCustomerModalVisible(false)}
              >
                <Ionicons name="close" size={22} color="#333" />
              </TouchableOpacity>
            </View>

            <View style={styles.modalSearchBox}>
              <Ionicons name="search-outline" size={20} color="#777" style={{ marginRight: 8 }} />
              <TextInput
                style={styles.modalSearchInput}
                placeholder="Search by customer name or phone..."
                placeholderTextColor="#999"
                value={customerSearch}
                onChangeText={setCustomerSearch}
              />
              {customerSearch.length > 0 && (
                <TouchableOpacity onPress={() => setCustomerSearch('')}>
                  <Ionicons name="close-circle" size={18} color="#999" />
                </TouchableOpacity>
              )}
            </View>

            <FlatList
              data={filteredCustomers}
              keyExtractor={(item) => String(item._id)}
              keyboardShouldPersistTaps="handled"
              contentContainerStyle={{ paddingBottom: 30 }}
              renderItem={({ item }) => {
                const isSelected = selectedCustomer?._id === item._id;
                return (
                  <TouchableOpacity
                    style={[styles.modalCustomerItem, isSelected && styles.modalCustomerItemSelected]}
                    onPress={() => handleCustomerSelect(item)}
                  >
                    <View style={styles.modalCustomerAvatar}>
                      <Text style={styles.modalCustomerAvatarText}>
                        {(item.CustomerName || 'C').charAt(0).toUpperCase()}
                      </Text>
                    </View>
                    <View style={styles.modalCustomerInfo}>
                      <Text style={styles.modalCustomerName}>{item.CustomerName}</Text>
                      <View style={styles.modalCustomerSubRow}>
                        <Ionicons name="call-outline" size={13} color="#666" style={{ marginRight: 4 }} />
                        <Text style={styles.modalCustomerSub}>{item.MobileNumber || 'No phone'}</Text>
                        {item.City ? (
                          <>
                            <Text style={styles.dotSeparator}>•</Text>
                            <Ionicons name="location-outline" size={13} color="#666" style={{ marginRight: 2 }} />
                            <Text style={styles.modalCustomerSub}>{item.City}</Text>
                          </>
                        ) : null}
                      </View>
                    </View>
                    <Ionicons
                      name={isSelected ? 'checkmark-circle' : 'chevron-forward'}
                      size={22}
                      color={isSelected ? '#27ae60' : '#bbb'}
                    />
                  </TouchableOpacity>
                );
              }}
              ListEmptyComponent={
                <View style={styles.modalEmptyState}>
                  <Ionicons name="person-outline" size={44} color="#ccc" />
                  <Text style={styles.modalEmptyText}>No customers found</Text>
                </View>
              }
            />
          </View>
        </View>
      </Modal>

      <Modal
        visible={productModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setProductModalVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeaderRow}>
              <View>
                <Text style={styles.modalSheetTitle}>Select Product</Text>
                <Text style={styles.modalSheetSubtitle}>
                  {filteredProducts.length} product(s) in inventory
                </Text>
              </View>
              <TouchableOpacity
                style={styles.modalCloseBtn}
                onPress={() => setProductModalVisible(false)}
              >
                <Ionicons name="close" size={22} color="#333" />
              </TouchableOpacity>
            </View>

            <View style={styles.modalSearchBox}>
              <Ionicons name="search-outline" size={20} color="#777" style={{ marginRight: 8 }} />
              <TextInput
                style={styles.modalSearchInput}
                placeholder="Search by product name or category..."
                placeholderTextColor="#999"
                value={productSearch}
                onChangeText={setProductSearch}
              />
              {productSearch.length > 0 && (
                <TouchableOpacity onPress={() => setProductSearch('')}>
                  <Ionicons name="close-circle" size={18} color="#999" />
                </TouchableOpacity>
              )}
            </View>

            <FlatList
              data={filteredProducts}
              keyExtractor={(item) => String(item._id)}
              keyboardShouldPersistTaps="handled"
              contentContainerStyle={{ paddingBottom: 30 }}
              renderItem={({ item }) => {
                const isSelected = seletetedproduct?._id === item._id;
                return (
                  <TouchableOpacity
                    style={[styles.modalProductItem, isSelected && styles.modalProductItemSelected]}
                    onPress={() => handleProductSelect(item)}
                  >
                    <Image
                      source={
                        item.ProductImage
                          ? { uri: item.ProductImage }
                          : require('../../image/product.png')
                      }
                      style={styles.modalProductThumb}
                      resizeMode="cover"
                    />
                    <View style={styles.modalProductInfo}>
                      <Text style={styles.modalProductName}>{item.Name}</Text>
                      <View style={styles.modalProductTagRow}>
                        {item.Category ? (
                          <Text style={styles.modalCategoryBadge}>{item.Category}</Text>
                        ) : null}
                        <Text style={styles.modalStockText}>
                          Stock: {item.StockQuantity || '0'} {item.Unit || ''}
                        </Text>
                      </View>
                      <Text style={styles.modalProductPrice}>₹ {Number(item.SellPrice || 0)}</Text>
                    </View>
                    <Ionicons
                      name={isSelected ? 'checkmark-circle' : 'chevron-forward'}
                      size={22}
                      color={isSelected ? '#27ae60' : '#bbb'}
                    />
                  </TouchableOpacity>
                );
              }}
              ListEmptyComponent={
                <View style={styles.modalEmptyState}>
                  <Ionicons name="cube-outline" size={44} color="#ccc" />
                  <Text style={styles.modalEmptyText}>No products found</Text>
                </View>
              }
            />
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
};

export default CreateBill;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f7f9',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.primary,
    paddingTop: Platform.OS === 'ios' ? 48 : 16,
    paddingBottom: 16,
    paddingHorizontal: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTextContainer: {
    flex: 1,
    marginLeft: 12,
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 13,
    marginTop: 2,
  },
  headerIconBadge: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollArea: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#eaeaea',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardHeaderIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#fdeeed',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  cardHeaderTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#222',
  },
  selectTriggerBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fdf6f5',
    borderWidth: 1.5,
    borderColor: '#fbd5d2',
    borderStyle: 'dashed',
    borderRadius: 12,
    padding: 14,
  },
  selectTriggerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  selectTriggerIcon: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    elevation: 1,
  },
  selectTriggerTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#222',
  },
  selectTriggerSubtitle: {
    fontSize: 12,
    color: '#777',
    marginTop: 2,
  },
  selectedCustomerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fafbfc',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#e8edf2',
  },
  customerAvatarCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#e74c3c',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  customerAvatarText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  customerDetailsCol: {
    flex: 1,
  },
  customerNameBold: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#222',
  },
  customerMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 3,
  },
  customerMetaText: {
    fontSize: 13,
    color: '#666',
    marginLeft: 4,
  },
  changeSelectorBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fdeeed',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    marginLeft: 8,
  },
  changeSelectorBtnText: {
    color: '#e74c3c',
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  selectedProductCard: {
    flexDirection: 'row',
    backgroundColor: '#fafbfc',
    borderRadius: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: '#e8edf2',
    alignItems: 'center',
  },
  selectedProductImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    backgroundColor: '#eee',
    marginRight: 12,
  },
  selectedProductMeta: {
    flex: 1,
  },
  selectedProductTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#222',
  },
  productTagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  categoryBadgeText: {
    backgroundColor: '#fdeeed',
    color: '#e74c3c',
    fontSize: 11,
    fontWeight: 'bold',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginRight: 8,
  },
  stockBadgeText: {
    fontSize: 12,
    color: '#777',
  },
  selectedPriceText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#27ae60',
    marginTop: 4,
  },
  quantitySection: {
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  sectionSubLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#666',
    marginBottom: 8,
  },
  quantityRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  stepperContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fafbfc',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    paddingHorizontal: 6,
    height: 46,
  },
  stepperBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#f0f2f5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepperBtnDisabled: {
    backgroundColor: '#f8f9fa',
  },
  quantityValueText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222',
    minWidth: 42,
    textAlign: 'center',
  },
  subtotalBox: {
    alignItems: 'flex-end',
  },
  subtotalLabel: {
    fontSize: 12,
    color: '#888',
  },
  subtotalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#e74c3c',
    marginTop: 2,
  },
  inputGroup: {
    marginTop: 10,
  },
  labelWithAction: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#444',
    marginBottom: 6,
  },
  quickPayText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#e74c3c',
  },
  textInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fafbfc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 48,
  },
  currencyPrefix: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#777',
    marginRight: 6,
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    color: '#222',
    height: '100%',
  },
  methodPillRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  methodPill: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fafbfc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 8,
    paddingVertical: 10,
    marginHorizontal: 3,
  },
  methodPillActive: {
    backgroundColor: '#e74c3c',
    borderColor: '#e74c3c',
  },
  methodPillText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#444',
  },
  methodPillTextActive: {
    color: '#ffffff',
  },
  summaryCard: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#e8edf2',
    elevation: 2,
  },
  summaryHeaderTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222',
  },
  summaryDivider: {
    height: 1,
    backgroundColor: '#f0f0f0',
    marginVertical: 12,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 6,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#666',
  },
  summaryHighlightPrice: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#222',
  },
  summaryPaidValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#27ae60',
  },
  summaryRemainingValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  remainingAlert: {
    color: '#e74c3c',
    fontWeight: 'bold',
  },
  statusBadgeContainer: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusPaid: {
    backgroundColor: '#e6f7ec',
  },
  statusPartial: {
    backgroundColor: '#fff8e6',
  },
  statusPending: {
    backgroundColor: '#fdeeed',
  },
  statusBadgeText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  statusPaidText: {
    color: '#28a745',
  },
  statusPartialText: {
    color: '#f39c12',
  },
  statusPendingText: {
    color: '#e74c3c',
  },
  createBillButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: 12,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    marginBottom: 20,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  createBillButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '80%',
    padding: 20,
  },
  modalHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalSheetTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222',
  },
  modalSheetSubtitle: {
    fontSize: 12,
    color: '#777',
    marginTop: 2,
  },
  modalCloseBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#f2f2f2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalSearchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f6f7f9',
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 46,
    borderWidth: 1,
    borderColor: '#e8edf2',
    marginBottom: 14,
  },
  modalSearchInput: {
    flex: 1,
    fontSize: 14,
    color: '#222',
  },
  modalCustomerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f2f4f7',
    borderRadius: 10,
  },
  modalCustomerItemSelected: {
    backgroundColor: '#fef5f4',
  },
  modalCustomerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#e74c3c',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  modalCustomerAvatarText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalCustomerInfo: {
    flex: 1,
  },
  modalCustomerName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#222',
  },
  modalCustomerSubRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 3,
  },
  modalCustomerSub: {
    fontSize: 12,
    color: '#666',
  },
  dotSeparator: {
    marginHorizontal: 6,
    color: '#999',
  },
  modalProductItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f2f4f7',
    borderRadius: 10,
  },
  modalProductItemSelected: {
    backgroundColor: '#fef5f4',
  },
  modalProductThumb: {
    width: 50,
    height: 50,
    borderRadius: 8,
    backgroundColor: '#eee',
    marginRight: 12,
  },
  modalProductInfo: {
    flex: 1,
  },
  modalProductName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#222',
  },
  modalProductTagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 3,
  },
  modalCategoryBadge: {
    backgroundColor: '#fdeeed',
    color: '#e74c3c',
    fontSize: 10,
    fontWeight: 'bold',
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: 4,
    marginRight: 6,
  },
  modalStockText: {
    fontSize: 11,
    color: '#777',
  },
  modalProductPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#27ae60',
    marginTop: 2,
  },
  modalEmptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  modalEmptyText: {
    marginTop: 8,
    fontSize: 14,
    color: '#999',
  },
});
