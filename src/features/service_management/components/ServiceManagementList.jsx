import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Edit, Trash2 } from 'lucide-react-native'
import { Colors } from '../../../constants'

const ServiceManagementList = ({ item, onEdit, onDelete }) => {
    return (
        <View style={styles.card}>
            <View style={{ flex: 1 }}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.desc}>{item.description}</Text>
                {item.priceTiers?.map((t, i) => (
                    <Text key={i} style={styles.typeText}>
                        {t.type}: ₹{t.price}
                    </Text>
                ))}
            </View>
            <View style={styles.actions}>
                <TouchableOpacity onPress={() => onEdit(item)} style={styles.iconBtn}>
                    <Edit size={20} color={Colors.DEFAULT_SKY_BLUE} />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => onDelete(item)} style={styles.iconBtn}>
                    <Trash2 size={20} color={Colors.DEFAULT_DARK_RED} />
                </TouchableOpacity>
            </View>
        </View>
    )
}

export default ServiceManagementList

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        backgroundColor: Colors.DEFAULT_LIGHT_GRAY,
        padding: 12,
        borderRadius: 10,
        marginBottom: 10,
    },
    name: { fontWeight: 'bold', fontSize: 16 },
    desc: { color: '#555', marginVertical: 4 },
    typeText: { color: Colors.primary, fontSize: 13 },
    actions: { flexDirection: 'row', alignItems: 'center' },
    iconBtn: { marginHorizontal: 4 },
})