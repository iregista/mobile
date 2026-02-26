import {Text, TextInput, TextInputProps, View} from "react-native";
import DryRemixIcon from "./dry-remix-icon.tsx";
import {ThemeStyle} from "../assets/styles/themeStyle.tsx";
import {useThemeColorsHooks} from "../hooks/useThemeColors.hooks.tsx";
import React from 'react';
import globalStyle from "../assets/styles/global.style.tsx";

export interface DryInputTextProps extends Omit<TextInputProps, 'onChange'> {
    label?: string;                // Texte du label ou fallback du placeholder
    value: string;                 // Valeur du champ
    onChange: (text: string) => void; // Callback quand le texte change
    placeholder?: string;          // Texte indicatif
    icon?: string;                 // Nom de l’icône Remix
    secureTextEntry?: boolean;     // Pour masquer le texte (mot de passe)
}


export const DryInputText: React.FC<DryInputTextProps> = ({
                                                              label="eddf",
                                                              value,
                                                              onChange,
                                                              placeholder,
                                                              icon='ri-keyboard-line',
                                                              secureTextEntry,
                                                          } :DryInputTextProps) => {
    const COLORS: any = useThemeColorsHooks();
    const styles: any = ThemeStyle(COLORS);

    return (
        <View>
            <Text style={globalStyle.mb10}>{label}</Text>
            <View style={styles.inputWrapper}>
                {icon && <DryRemixIcon name={icon} size={20} color={COLORS.secondary} />}
                <TextInput
                    style={styles.input}
                    placeholder={placeholder || label}
                    value={value}
                    onChangeText={onChange}
                    secureTextEntry={secureTextEntry}
                />
            </View>
        </View>

    );
};
