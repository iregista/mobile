import React from 'react';
import { FlatList, Text, View, TouchableOpacity } from 'react-native';
import globalStyle from '../../../../assets/styles/global.style';
import EventCard from "./event-card.component.tsx";


type Props = {
    events: any[];
    styles: any;
};

const PopularEventsComponent = ({ events, styles }: Props) => {

    const renderLargeCard = ({ item }: { item: any }) => (
        <EventCard
            image={item.image}
            dateMonth={item.dateMonth}
            dateDay={item.dateDay}
            location={item.location}
            title={item.title}
            description={item.description}
            price={item.price}
        />
    );

    return (
        <View style={globalStyle.nmt10}>
            {/* Header */}
            <View style={[styles.categoryHeader, globalStyle.mt5]}>
                <Text style={styles.sectionTitle}>Événements Populaires</Text>
                <TouchableOpacity>
                    <Text style={[styles.viewAll, globalStyle.mt30]}>Voir tout</Text>
                </TouchableOpacity>
            </View>

            {/* Slider */}
            <View style={globalStyle.nmt10}>
                <FlatList
                    data={events}
                    keyExtractor={(item) => item.id}
                    renderItem={renderLargeCard}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={globalStyle.ph15}
                />
            </View>

        </View>
    );
};

export default PopularEventsComponent;
