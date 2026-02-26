import React from 'react';
import {
    StyleProp,
    StyleSheet,
    Text,
    TextStyle,
    TouchableOpacity,
    View,
    ViewStyle,
} from 'react-native';
import { useThemeColorsHooks } from "../hooks/useThemeColors.hooks.tsx";
import globalStyle from "../assets/styles/global.style.tsx";

export interface CheckboxOption {
    label: string;
    value: string;
}

export interface CheckboxGroupProps {
    options: CheckboxOption[];
    value: string[];
    label?: string;
    onChange: (values: string[]) => void;
    style?: StyleProp<ViewStyle>;
    optionStyle?: StyleProp<ViewStyle>;
    labelStyle?: StyleProp<TextStyle>;
}

export const DryCheckbox: React.FC<CheckboxGroupProps> = ({
                                                              options,
                                                              value = [],
                                                              label = "Sélectionnez",
                                                              onChange,
                                                              style,
                                                              optionStyle,
                                                              labelStyle,
                                                          }) => {
    const COLORS: any = useThemeColorsHooks();

    const toggleValue = (val: string) => {
        if (value.includes(val)) {
            onChange(value.filter(v => v !== val));
        } else {
            onChange([...value, val]);
        }
    };

    return (
        <View>
            <Text style={globalStyle.mb10}>{label}</Text>

            <View style={[{ marginBottom: 15 }, style]}>
                {options.map((opt) => {
                    const isChecked = value.includes(opt.value);

                    return (
                        <TouchableOpacity
                            key={opt.value}
                            style={[styles.optionWrapper, optionStyle]}
                            onPress={() => toggleValue(opt.value)}
                            activeOpacity={0.7}
                        >
                            <View
                                style={[
                                    styles.checkbox,
                                    {
                                        borderColor: COLORS.primary,
                                        backgroundColor: isChecked
                                            ? COLORS.primary
                                            : 'transparent',
                                    },
                                ]}
                            >
                                {isChecked && <View style={styles.checkMark} />}
                            </View>

                            <Text
                                style={[
                                    styles.label,
                                    { color: COLORS.text },
                                    labelStyle,
                                ]}
                            >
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
    checkbox: {
        width: 22,
        height: 22,
        borderRadius: 4,
        borderWidth: 2,
        alignItems: 'center',
        justifyContent: 'center',
    },
    checkMark: {
        width: 10,
        height: 10,
        backgroundColor: '#6e0202',
        borderRadius: 2,
    },
    label: {
        marginLeft: 12,
        fontSize: 16,
        fontWeight: '500',
    },
});
