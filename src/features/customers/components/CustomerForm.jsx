import { StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'
import { Colors } from '../../../constants'
import { Controller } from 'react-hook-form'

const CustomerForm = ({
    control,
    name,
    rules = {},
    placeholder,
    label,
    secureTextEntry,
    multiline,
    errors,
    type,
}) => {

    return (
        <View style={styles.container}>
            <Text style={styles.label}>{label}</Text>

            <Controller
                control={control}
                name={name}
                rules={rules}
                render={({ field: { onChange, onBlur, value } }) => {
                    return (
                        <TextInput
                            value={value}
                            onChangeText={onChange}
                            onBlur={onBlur}
                            placeholder={placeholder}
                            style={[
                                styles.input,
                                multiline && styles.multilineInput,
                                errors[name] && styles.errorInput
                            ]}
                            secureTextEntry={secureTextEntry}
                            multiline={multiline}
                        />
                    )
                }}
            />
            {errors[name]?.message && (
                <Text style={styles.errorText}>{errors[name].message}</Text>
            )}

        </View>
    )
}

export default CustomerForm

const styles = StyleSheet.create({
    container: {
        marginBottom: 16
    },
    label: {
        fontSize: 16,
        marginBottom: 8,
        fontWeight: '500',
        color: Colors.DEFAULT_BLACK,
    },
    input: {
        borderWidth: 1,
        borderColor: Colors.DEFAULT_DARK_GRAY,
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 8,
        fontSize: 16,
    },
    multilineInput: {
        minHeight: 100,
        textAlignVertical: 'top',
    },
    errorInput: {
        borderColor: Colors.DEFAULT_DARK_RED,
    },
    errorText: {
        color: Colors.DEFAULT_DARK_RED,
        fontSize: 12,
        marginTop: 4,
    },
})