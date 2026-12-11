import {
  FlatList,
  ImageBackground,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ActivityIndicator,
  Alert,
  RefreshControl,
} from 'react-native';
import React, { useState, useCallback } from 'react';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getUserBills, generatebillpdf } from '../../service/api/billapi';

const Billing = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [bills, setBills] = useState([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [expandedId, setExpandedId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [generatingPdfId, setGeneratingPdfId] = useState(null);
  const [pdfPaths, setPdfPaths] = useState({});

  const navigation = useNavigation();

  const loadBills = async () => {
    try {
      setLoading(true);
      const data = await getUserBills();
      const billList = Array.isArray(data) ? data : [];
      setBills(billList);

      const paths = {};
      for (const b of billList) {
        if (b._id) {
          const path = await AsyncStorage.getItem(`filepath_${b._id}`);
          if (path) {
            paths[b._id] = path;
          }
        }
      }
      setPdfPaths(paths);
    } catch (err) {
      console.log('LOAD BILLS ERROR:', err);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadBills();
    setRefreshing(false);
  };

  useFocusEffect(
    useCallback(() => {
      loadBills();
    }, [])
  );

  const handleGeneratePdf = async (item) => {
    if (generatingPdfId) {
      return;
    }

    try {
      setGeneratingPdfId(item._id);
      const path = await generatebillpdf(item);
      setPdfPaths((prev) => ({ ...prev, [item._id]: path }));
      Alert.alert('PDF Generated', `File saved successfully:\n${path}`);
    } catch (error) {
      Alert.alert('Error', error.message || 'Failed to generate PDF');
    } finally {
      setGeneratingPdfId(null);
    }
  };

  const filteredBills = bills.filter((b) => {
    const matchesSearch =
      (b.CustomerName || '').toLowerCase().includes(search.toLowerCase()) ||
      (b.ProductName || '').toLowerCase().includes(search.toLowerCase());

    if (!matchesSearch) return false;

    if (filter === 'Paid') return b.Status === 'Paid';
    if (filter === 'Pending') return b.Status === 'Pending';
    if (filter === 'Partial') return b.Status === 'Partial';
    return true;
  });

  const totalRevenue = (bills || []).reduce((acc, curr) => acc + Number(curr.PaidAmount || 0), 0);
  const totalPending = (bills || []).reduce((acc, curr) => acc + Number(curr.RemainingAmount || 0), 0);

  const renderBillCard = ({ item }) => {
    const isExpanded = expandedId === item._id;
    const isGenerating = generatingPdfId === item._id;
    const hasPdf = !!pdfPaths[item._id];
    const billDate = item.Date ? new Date(item.Date).toLocaleDateString() : 'N/A';

    return (
      <View style={styles.card}>
        <TouchableOpacity
          style={styles.cardHeader}
          onPress={() => setExpandedId(isExpanded ? null : item._id)}
          activeOpacity={0.7}
        >
          <View style={styles.headerInfo}>
            <Text style={styles.customerName}>{item.CustomerName}</Text>
            <Text style={styles.productName}>{item.ProductName}</Text>
          </View>
          <View style={styles.headerRight}>
            <Text
              style={[
                styles.statusBadge,
                item.Status === 'Paid'
                  ? styles.statusPaid
                  : item.Status === 'Partial'
                  ? styles.statusPartial
                  : styles.statusPending,
              ]}
            >
              {item.Status}
            </Text>
            <Icon
              name={isExpanded ? 'chevron-up' : 'chevron-down'}
              size={22}
              color="#555"
              style={{ marginLeft: 8 }}
            />
          </View>
        </TouchableOpacity>

        {isExpanded && (
          <View style={styles.cardDetails}>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Quantity:</Text>
              <Text style={styles.detailValue}>{item.Quantity}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Sell Price:</Text>
              <Text style={styles.detailValue}>₹ {item.SellPrice}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Total Price:</Text>
              <Text style={styles.detailValue}>₹ {item.TotalPrice}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Paid Amount:</Text>
              <Text style={styles.detailValue}>₹ {item.PaidAmount || 0}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Remaining Amount:</Text>
              <Text style={[styles.detailValue, { color: '#e74c3c' }]}>
                ₹ {item.RemainingAmount || 0}
              </Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Payment Method:</Text>
              <Text style={styles.detailValue}>{item.Method || 'Cash'}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Date:</Text>
              <Text style={styles.detailValue}>{billDate}</Text>
            </View>

            <TouchableOpacity
              style={[styles.pdfBtn, hasPdf && styles.pdfBtnSuccess]}
              onPress={() => handleGeneratePdf(item)}
              disabled={isGenerating}
            >
              {isGenerating ? (
                <ActivityIndicator color="#fff" size="small" />
              ) : (
                <>
                  <Icon
                    name={hasPdf ? 'document-text' : 'cloud-download-outline'}
                    size={18}
                    color="#fff"
                    style={{ marginRight: 6 }}
                  />
                  <Text style={styles.pdfBtnText}>
                    {hasPdf ? 'Open PDF' : 'Generate PDF'}
                  </Text>
                </>
              )}
            </TouchableOpacity>
          </View>
        )}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.search}>
        <Icon name="search-outline" size={22} color="#777" style={{ marginLeft: 4 }} />
        <TextInput
          placeholder="Search Customer or Product"
          placeholderTextColor="#999"
          value={search}
          onChangeText={setSearch}
          style={styles.searchInput}
        />
        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch('')}>
            <Icon name="close-circle" size={18} color="#999" style={{ marginRight: 6 }} />
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.filter}>
        <TouchableOpacity
          style={filter === 'All' ? styles.filterbtnActive : styles.filterbtn}
          onPress={() => setFilter('All')}
        >
          <Text style={filter === 'All' ? styles.filtertxtActive : styles.filtertxt}>All Bills</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={filter === 'Paid' ? styles.filterbtnActive : styles.filterbtn}
          onPress={() => setFilter('Paid')}
        >
          <Text style={filter === 'Paid' ? styles.filtertxtActive : styles.filtertxt}>Paid</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={filter === 'Pending' ? styles.filterbtnActive : styles.filterbtn}
          onPress={() => setFilter('Pending')}
        >
          <Text style={filter === 'Pending' ? styles.filtertxtActive : styles.filtertxt}>Pending</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={filter === 'Partial' ? styles.filterbtnActive : styles.filterbtn}
          onPress={() => setFilter('Partial')}
        >
          <Text style={filter === 'Partial' ? styles.filtertxtActive : styles.filtertxt}>Partial</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.bannerContainer}>
        <View style={styles.bannerRow}>
          <View style={styles.bannerMetric}>
            <Text style={styles.bannerLabel}>Total Revenue</Text>
            <Text style={styles.bannerValue}>₹ {totalRevenue}</Text>
          </View>
          <ImageBackground
            source={require('../../image/A4.png')}
            style={styles.bannerImg}
            imageStyle={{ borderRadius: 12 }}
          />
        </View>

        <View style={styles.bannerBottomRow}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={styles.statLabel}>Total Bills: </Text>
            <Text style={styles.statValue}>{bills.length}</Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={styles.statLabel}>Pending: </Text>
            <Text style={[styles.statValue, { color: '#e74c3c' }]}>₹ {totalPending}</Text>
          </View>
        </View>
      </View>

      {loading && bills.length === 0 ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#e74c3c" />
        </View>
      ) : (
        <FlatList
          data={filteredBills}
          keyExtractor={(item) => item._id}
          renderItem={renderBillCard}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={['#e74c3c']}
            />
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Icon name="receipt-outline" size={48} color="#ccc" />
              <Text style={styles.emptyText}>No bills found</Text>
            </View>
          }
        />
      )}

      <TouchableOpacity
        style={styles.floatingBtn}
        onPress={() => setModalVisible(true)}
      >
        <Icon name="add" size={30} color="#fff" />
      </TouchableOpacity>

      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <TouchableOpacity
              style={styles.closeBtn}
              onPress={() => setModalVisible(false)}
            >
              <Icon name="close" size={28} color="#000" />
            </TouchableOpacity>

            <Text style={styles.modalTitle}>Select Any Option</Text>

            <TouchableOpacity
              style={styles.optionBtn}
              onPress={() => {
                setModalVisible(false);
                navigation.navigate('CreateBill');
              }}
            >
              <Icon name="add-circle-outline" size={22} color="#e74c3c" />
              <Text style={styles.optionText}>Create Invoice</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.optionBtn}
              onPress={() => {
                setModalVisible(false);
                loadBills();
              }}
            >
              <Icon name="refresh-outline" size={22} color="#e74c3c" />
              <Text style={styles.optionText}>Refresh Bills</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default Billing;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f7f9',
  },
  search: {
    flexDirection: 'row',
    width: '94%',
    alignSelf: 'center',
    backgroundColor: '#fff',
    marginTop: 10,
    alignItems: 'center',
    borderRadius: 25,
    paddingHorizontal: 12,
    height: 46,
    elevation: 2,
  },
  searchInput: {
    fontSize: 15,
    flex: 1,
    marginLeft: 8,
    color: '#333',
  },
  filter: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 12,
    paddingHorizontal: 10,
  },
  filterbtn: {
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  filterbtnActive: {
    backgroundColor: '#e74c3c',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: '#e74c3c',
  },
  filtertxt: {
    fontSize: 14,
    color: '#555',
  },
  filtertxtActive: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  bannerContainer: {
    backgroundColor: '#fff',
    width: '94%',
    alignSelf: 'center',
    borderRadius: 14,
    marginTop: 12,
    padding: 14,
    elevation: 2,
  },
  bannerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bannerMetric: {
    flex: 1,
  },
  bannerLabel: {
    fontSize: 14,
    color: '#777',
  },
  bannerValue: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#222',
    marginTop: 2,
  },
  bannerImg: {
    width: 80,
    height: 50,
  },
  bannerBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  statLabel: {
    fontSize: 14,
    color: '#555',
  },
  statValue: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#222',
  },
  listContent: {
    padding: 12,
    paddingBottom: 90,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 10,
    overflow: 'hidden',
    elevation: 2,
    borderWidth: 1,
    borderColor: '#eee',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 14,
  },
  headerInfo: {
    flex: 1,
  },
  customerName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222',
  },
  productName: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    fontSize: 12,
    fontWeight: 'bold',
    overflow: 'hidden',
  },
  statusPaid: {
    backgroundColor: '#e6f7ec',
    color: '#28a745',
  },
  statusPartial: {
    backgroundColor: '#fff8e6',
    color: '#f39c12',
  },
  statusPending: {
    backgroundColor: '#fdeeed',
    color: '#e74c3c',
  },
  cardDetails: {
    padding: 14,
    paddingTop: 4,
    borderTopWidth: 1,
    borderTopColor: '#f5f5f5',
    backgroundColor: '#fafbfc',
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 5,
  },
  detailLabel: {
    fontSize: 14,
    color: '#666',
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  pdfBtn: {
    backgroundColor: '#e74c3c',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 8,
    marginTop: 12,
  },
  pdfBtnSuccess: {
    backgroundColor: '#27ae60',
  },
  pdfBtnText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 40,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    marginTop: 8,
    color: '#999',
    fontSize: 15,
  },
  floatingBtn: {
    position: 'absolute',
    bottom: 25,
    right: 20,
    backgroundColor: '#e74c3c',
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  modalContainer: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    minHeight: 220,
  },
  closeBtn: {
    alignSelf: 'flex-end',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  optionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
    marginBottom: 10,
  },
  optionText: {
    marginLeft: 12,
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
});
