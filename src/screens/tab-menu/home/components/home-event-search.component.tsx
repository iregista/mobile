import React from 'react';
import {Keyboard, StyleSheet, TextInput, TouchableOpacity, View} from 'react-native';
import {DryRow} from '../../../../components/dry-row.tsx';
import DryRemixIcon from "../../../../components/dry-remix-icon.tsx";
import {useThemeColorsHooks} from "../../../../hooks/useThemeColors.hooks.tsx";
import {RouteProp, useRoute} from "@react-navigation/core";
import {EventFilters} from "../../../../store/entities/event/event.interface.tsx";

interface EventSearchBarProps {
    navigation: any;
    onSearch?: (query: string) => void;
}

type HomeEventSearchRouteParams = {
    filters?: EventFilters;
};


export default function HomeEventSearchComponent({ navigation }: EventSearchBarProps) {
    const [query, setQuery] = React.useState('');
    const COLORS = useThemeColorsHooks();
    const route = useRoute<RouteProp<{ HomeEventSearch: HomeEventSearchRouteParams }, 'HomeEventSearch'>>();

    const filters : EventFilters = route.params?.filters || {
        category: null,
        city: null,
        price: null,
        date: null,
    };


    //const dispatch = useAppDispatch();

    const handleSearch = () => {
        Keyboard.dismiss();
        const baseParams = {
            search: query,
            fields: JSON.stringify(['label','description']),
            page: 1,
            rows: 10,
            category: filters.category,
            city: filters.city,
            price: filters.price,
            date: filters.date,
        };

        // Supprimer les clés nulles ou undefined
        const params = Object.fromEntries(
            Object.entries(baseParams).filter(([_, value]) => value != null)
        );

        if(!params.search || params.search === '') {
            delete params.fields;
            delete params.search;
        }

        //dispatch(getEvents(params));
        navigation.navigate('SearchStack', {
            screen: 'Search',
            params: params,
        });

    };

    return (
        <View style={styles.searchZone}>
            <DryRow gap={6}>
                <TextInput
                    style={styles.searchInput}
                    placeholder="Recherchez un évenement..."
                    placeholderTextColor="#888"
                    value={query}
                    onChangeText={setQuery}
                />

                <TouchableOpacity
                    onPress={() => navigation.navigate('EventFilter')}
                    style={styles.filterButton}
                >
                    <DryRemixIcon name={"ri-equalizer-2-line"} size={20} />
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.filterButtonActive, { backgroundColor: COLORS.primary }]}
                    onPress={handleSearch}
                >
                    <DryRemixIcon name={"ri-search-2-line"} color={COLORS.white} size={20} />
                </TouchableOpacity>
            </DryRow>
        </View>
    );
}

const styles = StyleSheet.create({
    searchZone: {
        marginVertical: 10,
    },
    searchInput: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        paddingHorizontal: 10,
        paddingVertical: 10,
    },
    filterButton: {
        padding: 10,
        borderRadius: 8,
        backgroundColor: '#eee',
        justifyContent: 'center',
        alignItems: 'center',
    },
    filterButtonActive: {
        padding: 10,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
});