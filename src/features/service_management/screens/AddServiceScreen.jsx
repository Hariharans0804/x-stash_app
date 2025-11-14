import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { buildSchema } from '../../../utils';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { Colors, Fonts } from '../../../constants';
import { ServiceManagementForm } from '../components'

const AddServiceScreen = ({ route, navigation }) => {

    const { fields, title, data, onSubmit } = route.params;

    const schema = buildSchema(fields);

    const { control, handleSubmit, formState: { errors }, reset, setValue } = useForm({
        defaultValues: {
            ...fields.reduce((acc, field) => {
                let value = data ? data[field.key] ?? '' : '';
                // if (field.key === 'types') value = data?.types || [];
                if (field.key === 'types') value = data?.types || data?.priceTiers || [];
                return { ...acc, [field.key]: value };
            }, {}),
            types__draftType: "",
            types__draftPrice: "",
        },
        resolver: yupResolver(schema),
    });




    const handleFormSubmit = (formData) => {
        const finalData = data?._id ? { ...formData, _id: data._id } : formData;
        onSubmit(finalData);
        navigation.goBack();
    };

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.heading}>
                {data?._id ? `Edit ${title}` : `Create ${title}`}
            </Text>

            {fields.map((field) => (
                <ServiceManagementForm
                    key={field.key}
                    control={control}
                    name={field.key}
                    label={field.label}
                    placeholder={field.placeholder}
                    multiline={field.type === 'textarea'}
                    errors={errors}
                    type={field.type}                 // "text" | "textarea" | "types"

                />
            ))}

            <TouchableOpacity
                style={styles.button}
                onPress={handleSubmit(handleFormSubmit)}
            >
                <Text style={styles.buttonText}>
                    {data?._id ? `Update ${title}` : `Add ${title}`}
                </Text>
            </TouchableOpacity>
        </ScrollView>
    )
}

export default AddServiceScreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.DEFAULT_WHITE,
        padding: 20,
        // borderWidth:1,
        // borderColor:'red'
    },
    heading: {
        fontSize: 24,
        fontFamily: Fonts.POPPINS_SEMI_BOLD,
        marginBottom: 20,
        color: Colors.DEFAULT_SKY_BLUE
    },
    button: {
        backgroundColor: Colors.DEFAULT_SKY_BLUE,
        padding: 16,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 20,
        marginBottom: 50
    },
    buttonText: {
        color: Colors.DEFAULT_WHITE,
        fontSize: 16,
        fontFamily: Fonts.POPPINS_SEMI_BOLD,
    }
})