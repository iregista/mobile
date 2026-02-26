import React, { useRef, useMemo } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import BottomSheet from '@gorhom/bottom-sheet';
import { useThemeColorsHooks } from "../hooks/useThemeColors.hooks.tsx";
import globalStyle from "../assets/styles/global.style.tsx";

export type DrySelectOptionType =
    | string
    | { label: string; _id: string };

export interface DrySelectProps {
    value: string;
    label?: string;
    onChange: (value: string) => void;
    options: DrySelectOptionType[];
    placeholder?: string;
    style?: any;
}

export const DrySelect: React.FC<DrySelectProps> = ({
                                                        value,
                                                        label = "Sélectionnez",
                                                        onChange,
                                                        options,
                                                        placeholder = "Sélectionnez",
                                                        style,
                                                    }) => {
    const COLORS: any = useThemeColorsHooks();
    const sheetRef = useRef<BottomSheet>(null);

    const transformedOptions = options.map(opt =>
        typeof opt === 'string'
            ? { label: opt, value: opt }
            : { label: opt.label, value: opt._id }
    );

    const selectedLabel = transformedOptions.find(opt => opt.value === value)?.label || '';

    const snapPoints = useMemo(() => ['40%'], []);

    const openSheet = () => {
        sheetRef.current?.expand();
    };

    const closeSheet = () => {
        sheetRef.current?.close();
    };

    return (
        <View>
            <Text style={globalStyle.mb10}>{label}</Text>

            <TouchableOpacity
                style={[styles.wrapper, { borderColor: COLORS.border }, style]}
                onPress={openSheet}
            >
                <Text style={{ color: value ? COLORS.text : '#999' }}>
                    {selectedLabel || placeholder}
                </Text>
                <Text style={styles.arrow}>▼</Text>
            </TouchableOpacity>

            <BottomSheet
                ref={sheetRef}
                index={-1}
                snapPoints={snapPoints}
                backgroundStyle={{ backgroundColor: COLORS.background }}
                handleIndicatorStyle={{ backgroundColor: '#ccc' }}
            >
                <FlatList
                    data={transformedOptions}
                    keyExtractor={(item) => item.value}
                    renderItem={({ item }) => (
                        <TouchableOpacity
                            style={styles.option}
                            onPress={() => {
                                onChange(item.value);
                                closeSheet();
                            }}
                        >
                            <Text style={{ color: COLORS.text }}>{item.label}</Text>
                        </TouchableOpacity>
                    )}
                />
            </BottomSheet>
        </View>
    );
};

const styles = StyleSheet.create({
    wrapper: {
        borderWidth: 1,
        borderRadius: 14,
        paddingHorizontal: 12,
        paddingVertical: 14,
        justifyContent: 'space-between',
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
    },
    arrow: {
        fontSize: 12,
        color: '#999',
    },
    option: {
        paddingVertical: 16,
        paddingHorizontal: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
});
