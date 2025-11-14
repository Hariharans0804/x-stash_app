import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Controller, useFieldArray, useWatch } from 'react-hook-form'
import { Colors } from '../../../constants'

const ServiceManagementForm = ({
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

    const isCustom = type === "custom";

    // Store items (type/price) in the form at `types`
    const { fields, append, remove } = useFieldArray({
        control,
        name: "types", // "types"
    });

    // RHF may put array errors under .message or .root.message
    const arrayError = errors?.types?.message || errors?.types?.root?.message;

    return (
        <View style={styles.container}>
            <Text style={styles.label}>{label}</Text>


            {/* // regular text / textarea fields */}
            {!isCustom && (
                <>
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
                </>
            )}


            {/* ---- TYPE & PRICE (controllers only, no local state) ---- */}
            {isCustom && (
                <>
                    <Controller
                        control={control}
                        name={`${name}__draftType`}
                        render={({ field: { value: draftType, onChange: setDraftType } }) => (
                            <Controller
                                control={control}
                                name={`${name}__draftPrice`}
                                render={({ field: { value: draftPrice, onChange: setDraftPrice } }) => (
                                    <View style={styles.row}>
                                        <TextInput
                                            placeholder="day / month"
                                            value={draftType || ""}
                                            onChangeText={setDraftType}
                                            style={[styles.input, styles.typeInput, styles.grayBG]}
                                        />
                                        <TextInput
                                            placeholder="Amount"
                                            keyboardType="numeric"
                                            value={draftPrice?.toString() || ""}
                                            onChangeText={setDraftPrice}
                                            style={[styles.input, styles.amountInput, styles.grayBG]}
                                        />
                                        <TouchableOpacity
                                            style={styles.addBtn}
                                            activeOpacity={0.8}
                                            onPress={() => {
                                                const t = (draftType || "").trim();
                                                const p = Number(draftPrice);
                                                if (!t || Number.isNaN(p)) return;
                                                append({ type: t, price: p });
                                                setDraftType("");
                                                setDraftPrice("");
                                            }}
                                        >
                                            <Text style={styles.addBtnText}>+ ADD</Text>
                                        </TouchableOpacity>
                                    </View>
                                )}
                            />
                        )}
                    />

                    {fields.map((item, idx) => (
                        <View key={item.id} style={styles.tierItem}>
                            <Text style={styles.tierText}>
                                {item.type} — ₹{item.price}
                            </Text>

                            <View style={styles.tierActions}>
                                <Controller
                                    control={control}
                                    name={`${name}__draftType`}
                                    render={({ field: { onChange: setDraftType } }) => (
                                        <Controller
                                            control={control}
                                            name={`${name}__draftPrice`}
                                            render={({ field: { onChange: setDraftPrice } }) => (
                                                <TouchableOpacity
                                                    style={styles.pillBtn}
                                                    onPress={() => {
                                                        setDraftType(String(item.type ?? ""));
                                                        setDraftPrice(String(item.price ?? ""));
                                                        remove(idx);
                                                    }}
                                                >
                                                    <Text style={styles.pillBtnTextPrimary}>Edit</Text>
                                                </TouchableOpacity>
                                            )}
                                        />
                                    )}
                                />

                                <TouchableOpacity
                                    style={[styles.pillBtn, styles.remove]}
                                    onPress={() => remove(idx)}
                                >
                                    <Text style={styles.pillBtnTextDanger}>Remove</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    ))}
                    {arrayError && <Text style={styles.errorText}>{arrayError}</Text>}
                </>
            )}

            {/* {errors[name] && (
                <Text style={styles.errorText}>{errors[name].message}</Text>
            )} */}
        </View>
    )
}

export default ServiceManagementForm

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
    row: { flexDirection: "row", alignItems: "center", gap: 12 },

    typeInput: { flex: 1.1 },
    amountInput: { flex: 1 },
    addBtn: {
        height: 44,
        paddingHorizontal: 18,
        borderRadius: 10,
        backgroundColor: "#EF4444",
        justifyContent: "center",
        alignItems: "center",
    },
    addBtnText: { color: "#fff", fontWeight: "500" },
    tierItem: {
        borderWidth: 1,
        borderColor: "#E5E7EB",
        backgroundColor: "#FFFFFF",
        borderRadius: 10,
        paddingVertical: 10,
        paddingHorizontal: 12,
        marginTop: 8,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    tierText: { fontSize: 14, color: "#111827" },
    tierActions: { flexDirection: "row", gap: 8 },
    pillBtn: {
        height: 32,
        paddingHorizontal: 12,
        borderRadius: 8,
        backgroundColor: "#E6F0FF",
        justifyContent: "center",
        alignItems: "center",
    },
    pillBtnTextPrimary: { color: "#2563EB", fontWeight: "700" },
    remove: { backgroundColor: "#FFE6E6" },
    pillBtnTextDanger: { color: "#EF4444", fontWeight: "700" },
})

