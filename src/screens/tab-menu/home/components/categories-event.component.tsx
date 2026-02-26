import React from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import globalStyle from '../../../../assets/styles/global.style';
import { DryRow } from '../../../../components/dry-row';
import DryRemixIcon from '../../../../components/dry-remix-icon';

type Category = {
    label: string;
    icon: string;
};

type Props = {
    categories: Category[];
    selectedCategory: string;
    onSelect: (label: string) => void;
    styles: any;
    colors: any;
};

const CategoriesComponent = ({
                                 categories,
                                 selectedCategory,
                                 onSelect,
                                 styles,
                                 colors,
                             }: Props) => {
    const renderCategory = ({ item }: { item: Category }) => {
        const isActive = selectedCategory === item.label;

        return (
            <TouchableOpacity
                style={[
                    styles.categoryButton,
                    isActive && styles.categorySelected,
                ]}
                onPress={() => onSelect(item.label)}>
                <DryRow gap={5}>
                    <DryRemixIcon
                        size={16}
                        name={item.icon}
                        color={isActive ? colors.dark : colors.light}
                    />
                    <Text
                        style={[
                            styles.categoryText,
                            isActive && styles.categoryTextSelected,
                        ]}>
                        {item.label}
                    </Text>
                </DryRow>
            </TouchableOpacity>
        );
    };

    return (
        <View style={globalStyle.nmt15}>
            <View style={styles.categoryHeader}>
                <Text style={styles.sectionTitle}>Catégories</Text>
                <TouchableOpacity style={globalStyle.mt10}>
                    <Text style={[styles.viewAll, globalStyle.mt20]}>Voir tout</Text>
                </TouchableOpacity>
            </View>

            <View style={globalStyle.nmt10}>
                <FlatList
                    data={categories}
                    keyExtractor={(item) => item.label}
                    renderItem={renderCategory}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={globalStyle.ph5}
                />
            </View>
        </View>
    );
};

export default CategoriesComponent;
