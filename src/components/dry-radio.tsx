import React from 'react';
import { StyleProp, StyleSheet, Text, TextStyle, TouchableOpacity, View, ViewStyle } from 'react-native';
import { useThemeColorsHooks } from "../hooks/useThemeColors.hooks.tsx";
import globalStyle from "../assets/styles/global.style.tsx";

export interface RadioOption {
    label: string;
    value: string; // valeur string pour la comparaison
}

export interface RadioGroupProps {
    options: RadioOption[];
    value?: string;
    label?: string;
    onChange: (value: string) => void;
    style?: StyleProp<ViewStyle>;
    optionStyle?: StyleProp<ViewStyle>;
    labelStyle?: StyleProp<TextStyle>;
}

export const DryRadio: React.FC<RadioGroupProps> = ({
                                                        options,
                                                        value = '',
                                                        label = "Selectionnez",
                                                        onChange,
                                                        style,
                                                        optionStyle,
                                                        labelStyle,
                                                    }) => {
    const COLORS: any = useThemeColorsHooks();

    return (
        <View>
            <Text style={globalStyle.mb10}>{label}</Text>
            <View style={[{ marginBottom: 15 }, style]}>
                {options.map(opt => {

                    console.log("####", opt.value, value)
                    const isSelected = value === opt.label;

                    return (
                        <TouchableOpacity
                            key={`${opt.label}-${opt.value}`} // ✅ clé unique pour éviter le warning
                            style={[styles.optionWrapper, optionStyle]}
                            onPress={() => onChange(opt.label)}
                            activeOpacity={0.7}
                        >
                            <View style={[styles.outerCircle, { borderColor: COLORS.primary }]}>
                                {isSelected && <View style={[styles.innerCircle, { backgroundColor: COLORS.primary }]} />}
                            </View>
                            <Text style={[styles.label, { color: COLORS.text }, labelStyle]}>
                                {opt.label}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    optionWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    outerCircle: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 2,
        alignItems: 'center',
        justifyContent: 'center',
    },
    innerCircle: {
        width: 12,
        height: 12,
        borderRadius: 6,
    },
    label: {
        marginLeft: 12,
        fontSize: 16,
        fontWeight: '500',
    },
});
