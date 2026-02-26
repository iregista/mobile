import React from 'react';
import {StyleSheet, Text, TextInput, TextInputProps, View,} from 'react-native';

type InputType = 'text' | 'email' | 'phone' | 'password';

// @ts-ignore
interface DryInputProps extends TextInputProps {
    label: string;
    type?: InputType;
    value: string;
    onChange: (value: string) => void;
}

// type DryInputProps = TextInputProps & {
//     label: string;
//     type?: InputType;
//     value: string;
//     onChange: (value: string) => void;
// }


export default function DryInput({
                                     label,
                                     type = 'text',
                                     value,
                                     onChange,
                                     ...props
                                 }: DryInputProps) {

    const keyboardTypeMap: Record<InputType, TextInputProps['keyboardType']> = {
        text: 'default',
        email: 'email-address',
        phone: 'phone-pad',
        password: 'default',
    };

    return (
        <View style={styles.container}>
            <Text style={styles.label}>{label}</Text>

            <TextInput
                value={value}
                onChangeText={onChange}
                keyboardType={keyboardTypeMap[type]}
                secureTextEntry={type === 'password'}
                autoCapitalize={type === 'email' ? 'none' : 'words'}
                {...props}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 16,
        borderWidth:2,
    },
    label: {
        fontSize: 12,
        color: '#777',
        marginBottom: 6,
    },

    input: {
        borderWidth: 1,
        borderColor: '#E5E5E5',
        borderRadius: 12,
        padding: 14,
        marginBottom: 16,
        width:'100%',
    },
});
