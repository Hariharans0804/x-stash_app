import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { Colors, Fonts } from '../../../constants'
import { ScreenHeader } from '../../../components'
import { serviceManagementFields } from '../data/servicesManagementFields'
import { fetchServicesAPI, createServicesAPI, editServicesAPI, deleteServicesAPI } from '../api/serviceApi'
import Toast from 'react-native-toast-message'
import { Edit, Trash2 } from 'lucide-react-native'
import { ServiceManagementList } from '../components'

const ServiceManagementScreen = ({ navigation }) => {

  const [searchText, setSearchText] = useState('');
  const [loading, setLoading] = useState(false);
  const [services, setServices] = useState([]);
  const [service, setService] = useState({});

  const fetchAllServices = async () => {
    setLoading(true);
    try {
      const res = await fetchServicesAPI();
      setServices(res.data?.services || []);
      // console.log('Services fetched', res.data.services);
    } catch (err) {
      console.error('Error fetching services:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllServices();
    console.log('Services fetched', services);

  }, []);


  const handleServiceSubmit = async (serviceData) => {
    // Logic to handle form submission
    console.log('Form Data Submitted:', serviceData);
    try {
      const payload = { ...serviceData, priceTiers: serviceData.types?.map(t => ({ ...t, price: Number(t.price) })) };
      console.log('Payload to submit:', payload);

      if (serviceData._id) {
        // backend expects id inside the payload
        await editServicesAPI(payload);
        Toast.show({ type: "success", text1: "Service updated successfully!" });
      } else {
        await createServicesAPI(payload);
        Toast.show({ type: "success", text1: "Service created successfully!" });
      }

      setService({});
      fetchAllServices();

    } catch (error) {
      console.error('Error submitting service data:', error);
      Toast.show({ type: "error", text1: "An error occurred. Please try again." });
    }
  }


  const handleAdd = () => {
    // Logic to handle adding a new service
    // console.log('Add button pressed');
    setService({});
    navigation.navigate('AddService', {
      fields: serviceManagementFields,
      title: 'Service',
      data: {},
      onSubmit: handleServiceSubmit,
    });
  }

  const handleEdit = (service) => {
    // setService(service);
    console.log('Edit service:', service);
    navigation.navigate('AddService', {
      fields: serviceManagementFields,
      title: 'Service',
      // data: service,
      data: { ...service, types: service.priceTiers ?? [] },
      onSubmit: handleServiceSubmit
    });
  }

  const handleDelete = async (item) => {
    try {
      await deleteServicesAPI(item);
      Toast.show({ type: "success", text1: "Service deleted successfully!" });
      await fetchAllServices();
    } catch (err) {
      console.error('Error deleting service:', err);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Service Management</Text>
      <ScreenHeader searchText={searchText} setSearchText={setSearchText} handleAdd={handleAdd} />

      {loading ? (
        <ActivityIndicator size="large" color={Colors.DEFAULT_SKY_BLUE} />
      ) : (
        <FlatList
          data={services}
          keyExtractor={(item) => item._id}
          style={styles.flatListContainer}
          renderItem={({ item }) => (
            <ServiceManagementList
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

export default ServiceManagementScreen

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