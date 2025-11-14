import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Keyboard, KeyboardAvoidingView, TouchableWithoutFeedback, Platform, } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { Dropdown } from 'react-native-element-dropdown';
import { buildSchema } from '../../../utils';
import { createAccountFields } from '../data/accountFields';
import { createAccountAPI } from '../api/createAccountApi';
import Toast from 'react-native-toast-message';

const validationSchema = buildSchema(createAccountFields);

const CreateAccountScreen = ({ navigation }) => {
    const { control, handleSubmit, formState: { errors }, reset } = useForm({
        resolver: yupResolver(validationSchema),
        defaultValues: createAccountFields.reduce((acc, field) => {
            acc[field.key] = '';
            return acc;
        }, {}),
    });

    const onSubmit = async (data) => {
        try {
            // ensure phone is string and add default plan if needed
            const payload = { ...data, phone: String(data.phone), plan: 'starter' };
            const result = await createAccountAPI(payload);

            console.log('Account created:', result);

            Toast.show({ type: 'success', text1: 'Your account has been created successfully!' });

            // Reset the form fields to empty
            reset();

            navigation.replace('Login'); // Navigate to login or another screen after successful account creation

        } catch (error) {
            console.error('Failed to create account:', error);
            Toast.show({ type: 'error', text1: `Failed to create account: ${error.message}` });
        }
    };


    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
            <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                <ScrollView
                    contentContainerStyle={{ flexGrow: 1 }}
                    keyboardShouldPersistTaps="handled">
                    <View style={styles.container}>
                        <Text style={styles.title}>Create Account</Text>

                        {createAccountFields.map((field) => (
                            <View key={field.key} style={styles.inputContainer}>
                                <Text style={styles.label}>{field.label}</Text>

                                <Controller
                                    control={control}
                                    name={field.key}
                                    render={({ field: { onChange, onBlur, value } }) => (
                                        <>
                                            {field.type === 'dropdown' ? (
                                                <Dropdown
                                                    style={styles.dropdown}
                                                    data={field.options}
                                                    labelField="label"
                                                    valueField="value"
                                                    placeholder={field.placeholder}
                                                    placeholderStyle={{ color: '#888' }}
                                                    selectedTextStyle={{ color: '#000' }}
                                                    value={value}
                                                    onChange={(item) => onChange(item.value)}
                                                    renderItem={(item) => (
                                                        <View style={styles.dropdownItem}>
                                                            <Text>{item.label}</Text>
                                                        </View>
                                                    )}
                                                />
                                            ) : (
                                                <TextInput
                                                    style={styles.input}
                                                    placeholder={field.placeholder}
                                                    onBlur={onBlur}
                                                    onChangeText={onChange}
                                                    value={value}
                                                    secureTextEntry={field.type === 'password'}
                                                    keyboardType={field.type === 'number' ? 'numeric' : 'default'}
                                                />
                                            )}
                                        </>
                                    )}
                                />

                                {errors[field.key] && (
                                    <Text style={styles.error}>{errors[field.key]?.message}</Text>
                                )}
                            </View>
                        ))}

                        <TouchableOpacity style={styles.button} onPress={handleSubmit(onSubmit)}>
                            <Text style={styles.buttonText}>Create Account</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
    );
};

export default CreateAccountScreen;

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 20,
        paddingTop: 30,
        paddingBottom: 50,
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 22,
        fontWeight: '700',
        textAlign: 'center',
        marginBottom: 20,
    },
    inputContainer: {
        marginBottom: 15,
    },
    label: {
        fontWeight: '600',
        color: '#333',
        marginBottom: 5,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 10,
        padding: 12,
        fontSize: 16,
    },
    dropdown: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 10,
        paddingHorizontal: 12,
        paddingVertical: 4,
        height: 50,
        justifyContent: 'center',
    },
    dropdownItem: {
        paddingVertical: 12,
        paddingHorizontal: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    error: {
        color: 'red',
        marginTop: 4,
        fontSize: 13,
    },
    button: {
        backgroundColor: '#4C6EF5',
        borderRadius: 10,
        paddingVertical: 14,
        marginTop: 20,
        marginBottom: 50,
    },
    buttonText: {
        color: '#fff',
        textAlign: 'center',
        fontWeight: '700',
        fontSize: 16,
    },
});
