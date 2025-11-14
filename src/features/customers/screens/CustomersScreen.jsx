import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { Colors, Fonts } from '../../../constants'
import { ScreenHeader } from '../../../components';
import { customerFields } from '../data/customersFields';
import { fetchCustomersAPI, createCustomerAPI, deleteCustomerAPI, editCustomerAPI } from '../api/customerApi';
import Toast from 'react-native-toast-message';
import { flattenCustomerForForm, shapeCustomerForAPI } from '../utils';
import { CustomersList } from '../components';

const CustomersScreen = ({ navigation }) => {

  const [searchText, setSearchText] = useState('');
  const [loading, setLoading] = useState(false);
  const [customers, setCustomers] = useState([]);
  const [customer, setCustomer] = useState({});

  const fetchAllCustomers = async () => {
    setLoading(true);
    try {
      const res = await fetchCustomersAPI();
      setCustomers(res.data?.customers || []);
      console.log('Customers fetched', res.data.customers);
    } catch (err) {
      console.error('Error fetching customers:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllCustomers();
  }, []);

  const handleCustomerSubmit = async (customerData) => {
    // formData is FLAT. Shape before sending.
    console.log('Customer Form Data Submitted:', customerData);

    try {
      const payload = shapeCustomerForAPI(customerData);
      console.log('Payload to submit:', payload);

      if (customerData._id) {
        await editCustomerAPI(payload);
        console.log('Customer updated successfully!');
        Toast.show({ type: "success", text1: "Customer updated successfully!" });
      } else {
        await createCustomerAPI(payload);
        console.log('Customer created successfully!');
        Toast.show({ type: "success", text1: "Customer created successfully!" });
      }

      setCustomer({});
      fetchAllCustomers();
    } catch (error) {

    }
  }

  const handleAdd = () => {
    setCustomer({});
    navigation.navigate('AddCustomer', {
      fields: customerFields,
      title: 'Customer',
      data: {}, // empty for new create
      onSubmit: handleCustomerSubmit,
    });
  }

  const handleEdit = (customer) => {
    // setCustomer(customer);
    navigation.navigate('AddCustomer', {
      fields: customerFields,
      title: 'Customer',
      data: flattenCustomerForForm(customer), // EDIT: flatten for defaults,
      onSubmit: handleCustomerSubmit,
    });
  };


  const handleDelete = async (item) => {
    try {
      await deleteCustomerAPI(item);
      Toast.show({ type: "success", text1: "Service deleted successfully!" });
      await fetchAllCustomers();
    } catch (err) {
      console.error('Error deleting service:', err);
    }
  };


  return (
    <View style={styles.container}>
      <Text style={styles.title}>Customers</Text>

      <ScreenHeader searchText={searchText} setSearchText={setSearchText} handleAdd={handleAdd} />


      {loading ? (
        <ActivityIndicator size="large" color={Colors.DEFAULT_SKY_BLUE} />
      ) : (
        <FlatList
          data={customers}
          keyExtractor={(item) => item._id}
          style={styles.flatListContainer}
          renderItem={({ item }) => (
            <CustomersList
              item={item}
              navigation={navigation}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No services yet</Text>
          }
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}

    </View>
  )
}

export default CustomersScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.DEFAULT_WHITE,
    // padding: 16
  },
  title: {
    fontSize: 22,
    // lineHeight: 22 * 1.4,
    fontFamily: Fonts.POPPINS_SEMI_BOLD,
    padding: 10,
    color: Colors.DEFAULT_SKY_BLUE
  },
  flatListContainer: {
    // borderWidth:1,
    paddingHorizontal: 10,
  },
  emptyText: {
    textAlign: 'center',
    fontSize: 16,
    fontFamily: Fonts.POPPINS_MEDIUM,
    color: Colors.DEFAULT_DARK_GRAY
  },
})