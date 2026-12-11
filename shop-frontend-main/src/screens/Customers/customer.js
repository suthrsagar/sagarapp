
import {
  FlatList,
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import Icon from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Base_url } from '../../service/config';
import axios from 'axios';
import { showCustomer } from '../../service/api/custumer';
import { getUserBills } from '../../service/api/billapi';
import { useDispatch, useSelector } from 'react-redux';

const Customer = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [customer, setCustomer] = useState([]);
  const [bills, setBills] = useState([]);
  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState(null);
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const Customerdata = useSelector(state => state.Custumers.Custumers);
  const customerlen = (Customerdata || []).length;
  const pendingPayment = (Customerdata || []).reduce((total, customer) => {
    const customerBill = (bills || []).find(b => String(b.CustomerID) === String(customer._id));
    const purchase = customer?.purchaseHistory?.[0] || (customerBill ? {
      PaymentStatus: customerBill.Status,
      TotalAmount: customerBill.RemainingAmount || customerBill.TotalPrice,
    } : null);

    if (purchase?.PaymentStatus === "Pending" || purchase?.PaymentStatus === "Partial") {
      return total + Number(purchase?.TotalAmount || 0);
    }
    return total;
  }, 0);

  const paidPayment = (Customerdata || []).reduce((total, customer) => {
    const customerBill = (bills || []).find(b => String(b.CustomerID) === String(customer._id));
    const purchase = customer?.purchaseHistory?.[0] || (customerBill ? {
      PaymentStatus: customerBill.Status,
      TotalAmount: customerBill.PaidAmount || customerBill.TotalPrice,
    } : null);

    if (purchase?.PaymentStatus === "Paid") {
      return total + Number(purchase?.TotalAmount || 0);
    }
    return total;
  }, 0);

  useFocusEffect(
    useCallback(() => {
      showCustomer();
      getUserBills().then((data) => setBills(Array.isArray(data) ? data : []));
    }, [])
  );



  return (
    <View style={styles.container}>
      <View style={styles.search}>
        <Icon name="search-outline" size={22} color="#777" />

        <TextInput
          placeholder="Search Customer"
          placeholderTextColor="#999"
          value={search}
          onChangeText={setSearch}
          style={styles.searchInput}
        />

        <TouchableOpacity>
          <Icon name="funnel-outline" size={22} color="#d84335" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.btn1}
          onPress={() => navigation.navigate('AddCustumer')}>
          <Text style={styles.btn1txt}>Add Customer</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.filter}>
        <TouchableOpacity style={styles.filterbtn1}>
          <Text style={styles.filtertxt1}>All</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.filterbtn}>
          <Text style={styles.filtertxt}>Active</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.filterbtn}>
          <Text style={styles.filtertxt}>Pending</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.filterbtn}>
          <Text style={styles.filtertxt}>VIP</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.filterbtn}>
          <Text style={styles.filtertxt}>New</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.data1}>
        <View style={styles.cardItem}>
          <View style={styles.statIcon}>
            <Icon name="people-outline" size={20} color="#d84335" />
          </View>

          <View>
            <Text style={styles.txt1}>Total Customers</Text>
            <Text style={styles.txt2}>{customerlen}</Text>
          </View>
        </View>

        <View style={styles.cardItem}>
          <View style={styles.statIcon}>
            <Icon name="card-outline" size={20} color="#d84335" />
          </View>

          <View>
            <Text style={styles.txt1}>Pending Amount</Text>
            <Text style={styles.txt2}>₹{pendingPayment}</Text>
          </View>
        </View>

        <View style={styles.cardItemNoBorder}>
          <View style={styles.statIcon}>
            <MaterialCommunityIcons
              name="account-check-outline"
              size={20}
              color="#d84335"
            />
          </View>

          <View>
            <Text style={styles.txt1}>Paid Payment</Text>
            <Text style={styles.txt2}>{paidPayment}</Text>
          </View>
        </View>
      </View>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View>
          {(Customerdata || []).slice().reverse().map((item) => {
            const customerBill = (bills || []).find((b) => String(b.CustomerID) === String(item._id));
            const purchase = item.purchaseHistory?.[0] || (customerBill ? {
              ProductName: customerBill.ProductName,
              PaymentMethod: customerBill.Method,
              PurchaseDate: customerBill.Date ? new Date(customerBill.Date).toLocaleDateString() : 'N/A',
              PaymentStatus: customerBill.Status,
              Quantity: customerBill.Quantity,
              TotalAmount: customerBill.TotalPrice,
            } : null);

            let statusColor = "red";
            if (purchase?.PaymentStatus === "Paid") {
              statusColor = "green";
            } else if (purchase?.PaymentStatus === "Pending") {
              statusColor = "orange";
            }

            const isExpanded = expandedId === item._id;

            return (
              <View style={styles.customerCard1} key={item._id}>
                <TouchableOpacity
                  style={styles.customerHeaderToggle}
                  onPress={() => setExpandedId(isExpanded ? null : item._id)}
                  activeOpacity={0.7}
                >
                  <View style={styles.customerHeaderLeft}>
                    <View style={styles.customerInitialBadge}>
                      <Text style={styles.customerInitialText}>
                        {(item.CustomerName || 'C').charAt(0).toUpperCase()}
                      </Text>
                    </View>
                    <Text style={styles.customerName}>
                      {item.CustomerName}
                    </Text>
                  </View>
                  <Icon
                    name={isExpanded ? 'chevron-up' : 'chevron-down'}
                    size={22}
                    color="#555"
                  />
                </TouchableOpacity>

                {isExpanded && (
                  <View style={styles.customerExpandedBody}>
                    <View style={styles.infoRow}>
                      <Text style={styles.label}>Email</Text>
                      <Text style={styles.value}>{item.Email || 'N/A'}</Text>
                    </View>

                    <View style={styles.infoRow}>
                      <Text style={styles.label}>Mobile</Text>
                      <Text style={styles.value}>{item.MobileNumber || 'N/A'}</Text>
                    </View>

                    <View style={styles.infoRow}>
                      <Text style={styles.label}>Address</Text>
                      <Text style={styles.value}>{item.Address || 'N/A'}</Text>
                    </View>

                    <View style={styles.infoRow}>
                      <Text style={styles.label}>City</Text>
                      <Text style={styles.value}>{item.City || 'N/A'}</Text>
                    </View>

                    <View style={styles.infoRow}>
                      <Text style={styles.label}>Pincode</Text>
                      <Text style={styles.value}>{item.Pincode || 'N/A'}</Text>
                    </View>

                    <View style={styles.divider} />

                    <Text style={styles.sectionTitle}>
                      Purchase Details
                    </Text>

                    <View style={styles.infoRow}>
                      <Text style={styles.label}>Product</Text>
                      <Text style={styles.value}>
                        {purchase?.ProductName || purchase?.Name || "N/A"}
                      </Text>
                    </View>

                    <View style={styles.infoRow}>
                      <Text style={styles.label}>Payment Method</Text>
                      <Text style={styles.value}>
                        {purchase?.PaymentMethod || "N/A"}
                      </Text>
                    </View>

                    <View style={styles.infoRow}>
                      <Text style={styles.label}>Purchase Date</Text>
                      <Text style={styles.value}>
                        {purchase?.PurchaseDate || "N/A"}
                      </Text>
                    </View>

                    <View style={styles.infoRow}>
                      <Text style={styles.label}>Payment Status</Text>
                      <Text
                        style={[
                          styles.status,
                          { color: statusColor }
                        ]}
                      >
                        {purchase?.PaymentStatus || "N/A"}
                      </Text>
                    </View>

                    <View style={styles.infoRow}>
                      <Text style={styles.label}>Quantity</Text>
                      <Text style={styles.value}>
                        {purchase?.Quantity ?? "N/A"}
                      </Text>
                    </View>

                    <View style={styles.infoRow}>
                      <Text style={styles.label}>Total Amount</Text>
                      <Text style={styles.amount}>
                        ₹{purchase?.TotalAmount ?? 0}
                      </Text>
                    </View>
                  </View>
                )}
              </View>
            );
          })}
        </View>
      </ScrollView>


      <TouchableOpacity
        style={styles.floatingBtn}
        onPress={() => setModalVisible(true)}>
        <Icon name="add" size={30} color="#fff" />
      </TouchableOpacity>

      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <TouchableOpacity
              style={styles.closeBtn}
              onPress={() => setModalVisible(false)}>
              <Icon name="close" size={28} color="#000" />
            </TouchableOpacity>

            <Text style={styles.modalTitle}>Select Any Option</Text>

            <TouchableOpacity
              style={styles.optionBtn}
              onPress={() => {
                setModalVisible(false);
                navigation.navigate('AddCustumer');
              }}>
              <Icon name="person-add-outline" size={22} color="#d84335" />
              <Text style={styles.optionText}>Add Customer</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.optionBtn}>
              <Icon name="document-text-outline" size={22} color="#d84335" />
              <Text style={styles.optionText}>View Reports</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.optionBtn}>
              <Icon name="cash-outline" size={22} color="#d84335" />
              <Text style={styles.optionText}>Pending Payments</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View >
  );
};

export default Customer;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f7f8',
  },
  scrollContent: {
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 25,
  },

  customerCard1: {
    backgroundColor: '#fff',
    borderRadius: 14,
    marginBottom: 12,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#eee',
    overflow: 'hidden',
  },

  customerHeaderToggle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 14,
  },

  customerHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },

  customerInitialBadge: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#fff1ef',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  customerInitialText: {
    color: '#d84335',
    fontSize: 16,
    fontWeight: 'bold',
  },

  customerName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#222',
  },

  customerExpandedBody: {
    paddingHorizontal: 14,
    paddingBottom: 14,
    paddingTop: 4,
    borderTopWidth: 1,
    borderTopColor: '#f2f2f2',
    backgroundColor: '#fafbfc',
  },

  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 7,
  },

  label: {
    fontSize: 14,
    color: '#464141',
    flex: 1,
  },

  value: {
    fontSize: 14,
    color: '#222',
    fontWeight: '500',
    flex: 1.5,
    textAlign: 'right',
  },

  divider: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 10,
  },

  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#222',
    marginBottom: 5,
  },

  status: {
    fontSize: 14,
    fontWeight: '600',
    color: '#e67e22',
    flex: 1.5,
    textAlign: 'right',
  },

  amount: {
    fontSize: 15,
    fontWeight: '700',
    color: '#2e7d32',
    flex: 1.5,
    textAlign: 'right',
  },

  search: {
    flexDirection: 'row',
    width: '95%',
    alignSelf: 'center',
    backgroundColor: '#fff',
    marginTop: 10,
    alignItems: 'center',
    borderRadius: 18,
    paddingHorizontal: 12,
    paddingVertical: 7,
    elevation: 2,
  },

  searchInput: {
    fontSize: 15,
    flex: 1,
    marginLeft: 8,
    color: '#222',
  },

  btn1: {
    backgroundColor: '#d84335',
    paddingHorizontal: 13,
    paddingVertical: 10,
    borderRadius: 14,
    marginLeft: 8,
  },

  btn1txt: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '700',
  },

  filter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    marginTop: 12,
  },

  filterbtn: {
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderWidth: 1,
    borderColor: '#ead8d5',
  },

  filterbtn1: {
    backgroundColor: '#d84335',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 7,
  },

  filtertxt: {
    fontSize: 13,
    color: '#666',
    fontWeight: '500',
  },

  filtertxt1: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },

  data1: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    paddingVertical: 14,
    paddingHorizontal: 10,
    marginTop: 14,
    width: '95%',
    alignSelf: 'center',
    borderRadius: 16,
    elevation: 2,
  },

  cardItem: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRightWidth: 1,
    borderColor: '#eee',
    paddingRight: 12,
    flex: 1,
  },

  cardItemNoBorder: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    paddingLeft: 8,
  },

  statIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: '#fff1ef',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 7,
  },

  txt1: {
    fontSize: 10,
    color: '#777',
    fontWeight: '500',
  },

  txt2: {
    fontSize: 15,
    color: '#222',
    fontWeight: '700',
    marginTop: 2,
  },

  image: {
    backgroundColor: '#d84335',
    width: '95%',
    alignSelf: 'center',
    padding: 15,
    borderRadius: 17,
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },

  manage: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '800',
  },

  track: {
    color: '#ffeceb',
    fontSize: 13,
    marginTop: 5,
    lineHeight: 18,
  },

  btn2: {
    backgroundColor: '#fff',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 9,
    width: 115,
    alignItems: 'center',
    marginTop: 14,
  },

  btn2Text: {
    fontSize: 13,
    fontWeight: '600',
    color: '#d84335',
  },

  customerImage: {
    width: 90,
    height: 90,
    borderRadius: 15,
  },

  listContainer: {
    paddingHorizontal: 12,
    paddingTop: 5,
    paddingBottom: 100,
  },

  customerCard: {
    backgroundColor: '#fff',
    marginTop: 10,
    padding: 14,
    borderRadius: 17,
    elevation: 2,
  },

  customerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  customerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },

  avatar: {
    width: 45,
    height: 45,
    borderRadius: 14,
    backgroundColor: '#fff0ed',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
  },

  avatarText: {
    color: '#d84335',
    fontSize: 19,
    fontWeight: '800',
  },

  customerName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#222',
  },

  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },

  phoneText: {
    fontSize: 12,
    color: '#777',
    marginLeft: 5,
  },

  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 3,
  },

  locationText: {
    fontSize: 11,
    color: '#999',
    marginLeft: 4,
  },

  statusBadge: {
    backgroundColor: '#fff1ef',
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 12,
    marginLeft: 8,
  },

  statusText: {
    color: '#d84335',
    fontSize: 11,
    fontWeight: '700',
  },

  noPurchaseBadge: {
    backgroundColor: '#f1f1f1',
  },

  noPurchaseText: {
    color: '#888',
  },

  emailBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fafafa',
    padding: 8,
    borderRadius: 9,
    marginTop: 11,
  },

  emailText: {
    color: '#777',
    fontSize: 12,
    marginLeft: 6,
  },

  purchaseSection: {
    marginTop: 13,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 11,
  },

  purchaseTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },

  purchaseTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#333',
  },

  purchaseCount: {
    fontSize: 11,
    color: '#999',
  },

  purchaseCard: {
    backgroundColor: '#fafafa',
    borderRadius: 12,
    padding: 10,
    marginTop: 7,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },

  purchaseTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  productName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#333',
  },

  quantityText: {
    fontSize: 11,
    color: '#888',
    marginTop: 3,
  },

  amountBox: {
    alignItems: 'flex-end',
  },

  amountLabel: {
    fontSize: 10,
    color: '#999',
  },

  amount: {
    fontSize: 15,
    fontWeight: '800',
    color: '#d84335',
    marginTop: 2,
  },

  purchaseBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    paddingTop: 9,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },

  smallLabel: {
    fontSize: 10,
    color: '#999',
  },

  smallValue: {
    fontSize: 12,
    fontWeight: '600',
    color: '#444',
    marginTop: 2,
  },

  paid: {
    color: '#2e8b57',
  },



  pending: {
    color: '#d84335',
  },

  emptyPurchase: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    paddingTop: 11,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },

  emptyPurchaseText: {
    fontSize: 12,
    color: '#999',
    marginLeft: 7,
  },

  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 45,
  },

  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#555',
    marginTop: 10,
  },

  emptyText: {
    fontSize: 12,
    color: '#999',
    marginTop: 5,
  },

  floatingBtn: {
    position: 'absolute',
    bottom: 25,
    right: 20,
    backgroundColor: '#d84335',
    width: 58,
    height: 58,
    borderRadius: 29,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
  },

  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.45)',
  },

  modalContainer: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    padding: 20,
    minHeight: 280,
  },

  closeBtn: {
    alignSelf: 'flex-end',
  },

  modalTitle: {
    fontSize: 21,
    fontWeight: '800',
    color: '#222',
    marginBottom: 20,
  },

  optionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#fff5f3',
    borderRadius: 12,
    marginBottom: 10,
  },

  optionText: {
    marginLeft: 12,
    fontSize: 15,
    color: '#333',
    fontWeight: '600',
  },
});

