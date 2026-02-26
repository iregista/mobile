import React from 'react';
import { View, TextInput, TextInputProps, Text } from 'react-native';
import DryRemixIcon from "./dry-remix-icon.tsx";
import { useThemeColorsHooks } from "../hooks/useThemeColors.hooks.tsx";
import { ThemeStyle } from "../assets/styles/themeStyle.tsx";
import globalStyle from "../assets/styles/global.style.tsx";

export interface DryInputPhoneProps extends Omit<TextInputProps, 'onChange'> {
    label?: string;
    value: string;
    onChange: (text: string) => void;
    placeholder?: string;
    icon?: string;
}

export const DryInputPhone: React.FC<DryInputPhoneProps> = ({
                                                                value,
                                                                label = 'Numéro de téléphone',
                                                                onChange,
                                                                placeholder,
                                                                icon = 'ri-smartphone-line',
                                                            }) => {
    const COLORS: any = useThemeColorsHooks();
    const styles: any = ThemeStyle(COLORS);

    const handleChange = (text: string) => {
        // 🔒 1. Garder uniquement les chiffres
        const onlyDigits = text.replace(/[^0-9]/g, '');

        // 🔒 2. Limite à 14 chiffres
        const limited = onlyDigits.slice(0, 14);

        onChange(limited);
    };

    return (
        <View>
            <Text style={globalStyle.mb10}>{label}</Text>

            <View style={styles.inputWrapper}>
                {icon && (
                    <DryRemixIcon
                        name={icon}
                        size={20}
                        color={COLORS.secondary}
                    />
                )}

                <TextInput
                    style={styles.input}
                    placeholder={placeholder || 'Téléphone'}
                    value={value}
                    onChangeText={handleChange}
                    keyboardType="phone-pad"
                    inputMode="tel"        // ✅ force le clavier numérique (Android récent)
                    maxLength={14}
                    autoCorrect={false}
                    autoCapitalize="none"
                />
            </View>
        </View>
    );
};
