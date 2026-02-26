import React from 'react';
import {View, TextInput, TextInputProps, Text} from 'react-native';
import {useThemeColorsHooks} from "../hooks/useThemeColors.hooks.tsx";
import {ThemeStyle} from "../assets/styles/themeStyle.tsx";
import globalStyle from "../assets/styles/global.style.tsx";

// Définition des Props
export interface DryTextAreaProps extends Omit<TextInputProps, 'onChange'> {
    label?: string;                     // Valeur du champ texte
    value: string;                     // Valeur du champ texte
    onChange: (text: string) => void;  // Callback quand le texte change
    placeholder?: string;              // Texte indicatif
}

export const DryTextArea: React.FC<DryTextAreaProps> = ({
                                                            label="Description",
                                                            value,
                                                            onChange,
                                                            placeholder,
                                                        }) => {

    const COLORS: any = useThemeColorsHooks();
    const styles: any = ThemeStyle(COLORS);

    return (
        <View>
            <Text style={globalStyle.mb10}>{label}</Text>
        <View style={[styles.inputWrapper, { height: 120 }]}>
            <TextInput
                style={[styles.input, { height: 120, textAlignVertical: 'top' }]}
                placeholder={placeholder || 'Votre message'}
                value={value}
                onChangeText={onChange}
                multiline
            />
        </View>
        </View>
    );
};