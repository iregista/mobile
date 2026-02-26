import React, { useState } from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import DryRemixIcon from "../../../components/dry-remix-icon.tsx";

type RememberMeProps = {
    label?: string;
    defaultChecked?: boolean;
    onChange?: (value: boolean) => void;
};

export default function RememberMe({
                                       label = 'Se souvenir de moi',
                                       defaultChecked = false,
                                       onChange,
                                   }: RememberMeProps) {

    const [checked, setChecked] = useState(defaultChecked);

    const toggle = () => {
        const value = !checked;
        setChecked(value);
        onChange?.(value);
    };

    return (
        <TouchableOpacity
            style={styles.remember}
            onPress={toggle}
            activeOpacity={0.8}
        >
            <View style={[styles.checkbox, checked && styles.checked]}>
                {checked && (
                    <DryRemixIcon
                        name="ri-check-fill"
                        size={14}
                        color="#fff"
                    />
                )}
            </View>

            <Text style={styles.rememberText}>{label}</Text>
        </TouchableOpacity>
    );
}

const SECONDARY = '#293b53';

const styles = StyleSheet.create({
    remember: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    checkbox: {
        width: 18,
        height: 18,
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 4,
        justifyContent: 'center',
        alignItems: 'center',
    },
    checked: {
        backgroundColor: SECONDARY,
        borderColor: SECONDARY,
    },
    rememberText: {
        marginLeft: 8,
        fontSize: 12,
        color: '#777',
    },
});
