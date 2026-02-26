import React from 'react';
import {FlatList, Text, TouchableOpacity, View,} from 'react-native';
import {useNavigation, useRoute} from "@react-navigation/core";
import {useDispatch} from "react-redux";
import {AppDispatch} from "../../../store";
import {getEvents} from "../../../store/entities/event/event.actions.tsx";
import {SearchEventCardComponent} from "./components/search-event-card.component.tsx";
import {useAppSelector} from "../../../store/hooks.tsx";
import {EventInterface} from "../../../store/entities/event/event.interface.tsx";
import globalStyle from "../../../assets/styles/global.style.tsx";
import HomeEventSearchComponent from "../home/components/home-event-search.component.tsx";
import {useThemeColorsHooks} from "../../../hooks/useThemeColors.hooks.tsx";
import {SearchStyle} from "./search.style.tsx";
import {EventState} from "../../../store/entities/event/event.state.tsx";


export  function SearchScreen() {

    const navigation : any = useNavigation();
    const COLORS : any = useThemeColorsHooks();
    const styles: any = SearchStyle(COLORS);
    const route :any = useRoute();
    const dispatch: any = useDispatch<AppDispatch>();


   const params = route.params; // ✅ récupérer correctement
  //  const params : any = {page:1, rows:10};

    const events  : EventInterface[] = useAppSelector((state :{event:EventState}) : EventInterface[] => state.event.items);
    const loading : boolean = useAppSelector((state:{event:EventState}) :boolean => state.event.loading);
    const hasMore : boolean = useAppSelector((state:{event:EventState}):boolean => state.event.hasMore);
    const page : number = useAppSelector((state:{event:EventState}):number => state.event.page);
    const totalRecord : number = useAppSelector((state:{event:EventState}):number => state.event.totalItems);


    React.useEffect(() => {
        dispatch(getEvents(params));
    }, [dispatch, params]);

    return (
        <View style={styles.safe}>
            <View style={styles.container}>
                {/* Header + Search */}
                <View style={styles.headerRow}>
                    <Text style={styles.appTitle}>Back </Text>
                    <TouchableOpacity style={styles.filterBtn}>
                        <Text></Text>
                    </TouchableOpacity>
                </View>
                {/* Search + Filter */}
                <View style={[ globalStyle.pv5]}>
                    <HomeEventSearchComponent navigation={navigation} onSearch={(query) => console.log("Recherche :", query)} />
                </View>

                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>
                        {totalRecord} événement{totalRecord > 1 ? 's' : ''} trouvé{totalRecord > 1 ? 's' : ''}
                    </Text>
                </View>


                {/* Sections */}
                <FlatList
                    data={events}
                    keyExtractor={(item) => item._id}
                    renderItem={({ item }) => <SearchEventCardComponent event={item} />}
                    refreshing={loading}
                    onRefresh={() => dispatch(getEvents({ ...params, page: 1 }))}
                    onEndReached={() => {
                        if (hasMore) {
                            dispatch(getEvents({ ...params, page: page + 1 }));
                        }
                    }}
                    onEndReachedThreshold={0.5}
                    ListFooterComponent={<View style={globalStyle.height100} />}
                />
            </View>
        </View>
    );




}


