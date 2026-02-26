import React, { useState } from 'react';
import { View, TextInput, TextInputProps, Text } from 'react-native';
import DryRemixIcon from "./dry-remix-icon.tsx";
import { useThemeColorsHooks } from "../hooks/useThemeColors.hooks.tsx";
import { ThemeStyle } from "../assets/styles/themeStyle.tsx";
import globalStyle from "../assets/styles/global.style.tsx";

export interface DryInputEmailProps extends Omit<TextInputProps, 'onChange'> {
    label?: string;
    value: string;
    onChange: (text: string) => void;
    placeholder?: string;
    icon?: string;
}

export const DryInputEmail: React.FC<DryInputEmailProps> = ({
                                                                label = "Adresse email",
                                                                value,
                                                                onChange,
                                                                placeholder,
                                                                icon = 'ri-mail-send-line',
                                                            }) => {
    const COLORS: any = useThemeColorsHooks();
    const styles: any = ThemeStyle(COLORS);

    const [error, setError] = useState<string | null>(null);

    const emailRegex =
        /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    const handleChange = (text: string) => {
        // 🔒 nettoyage
        const cleaned = text
            .replace(/\s/g, '')
            .toLowerCase();

        onChange(cleaned);

        // 🔍 validation
        if (cleaned.length === 0) {
            setError(null);
        } else if (!emailRegex.test(cleaned)) {
            setError("Adresse email invalide");
        } else {
            setError(null);
        }
    };

    return (
        <View>
            <Text style={globalStyle.mb10}>{label}</Text>

            <View
                style={[
                    styles.inputWrapper,
                    error && { borderColor: COLORS.danger },
                ]}
            >
                {icon && (
                    <DryRemixIcon
                        name={icon}
                        size={20}
                        color={error ? COLORS.danger : COLORS.secondary}
                    />
                )}

                <TextInput
                    style={styles.input}
                    placeholder={placeholder || 'Email'}
                    value={value}
                    onChangeText={handleChange}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                    textContentType="emailAddress"
                />
            </View>

            {error && (
                <Text style={{ color: COLORS.danger, marginTop: 5 }}>
                    {error}
                </Text>
            )}
        </View>
    );
};
