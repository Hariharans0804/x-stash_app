import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Edit, Trash2 } from 'lucide-react-native';
import { Colors } from '../../../constants';

const formatAddress = (addr) => {
  if (!addr) return '';
  const parts = [addr.street, addr.city, addr.state, addr.zipCode, addr.country].filter(Boolean);
  return parts.join(', ');
};

const CustomersList = ({ item, onEdit, onDelete }) => {
  return (
    <View style={styles.listItem}>
      <View style={styles.row}>

        <View style={styles.listRight}>
          <Text style={styles.listTitle}>{item.name}</Text>
          {item.email ? <Text style={styles.listSub}>{item.email}</Text> : null}
          {item.phone ? <Text style={styles.listSub}>{item.phone}</Text> : null}
          {/* If you want address visible, uncomment: */}
          {/* {item.address ? <Text style={styles.listSub}>{formatAddress(item.address)}</Text> : null} */}
        </View>

        <View style={styles.actions}>
          <TouchableOpacity onPress={() => onEdit?.(item)} style={styles.iconBtn} accessibilityLabel="Edit customer">
            <Edit size={20} color={Colors.DEFAULT_SKY_BLUE} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => onDelete?.(item)} style={styles.iconBtn} accessibilityLabel="Delete customer">
            <Trash2 size={20} color={Colors.DEFAULT_DARK_RED} />
          </TouchableOpacity>
        </View>

      </View>
    </View>
  );
};

export default CustomersList;

// Reuse service card action styles + align with your palette
const styles = StyleSheet.create({
  // container
  listItem: {
    padding: 12,
    borderWidth: 1,
    borderColor: Colors.DEFAULT_BLACK,
    borderRadius: 10,
    marginBottom: 8,
    backgroundColor: '#fff',
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },

  // left side
  listRight: { flex: 1 },
  listTitle: { fontWeight: '600', marginBottom: 4, color: Colors.DEFAULT_BLUE, fontSize: 16 },
  listSub: { color: Colors.DEFAULT_SKY_BLUE, fontSize: 13, marginTop: 2 },

  // actions (same pattern as ServiceManagementList)
  actions: { flexDirection: 'row', alignItems: 'center' },
  iconBtn: { marginHorizontal: 4 },

  // (keeping these in case you still want text actions somewhere else)
  editLink: { color: Colors.DEFAULT_SKY_BLUE, fontWeight: '600' },
  deleteLink: { color: Colors.DEFAULT_DARK_RED, fontWeight: '600' },
});
