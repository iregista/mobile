import React from 'react';
import {FlatList, Text, TouchableOpacity, View} from 'react-native';
import globalStyle from '../../../../assets/styles/global.style';
import ExploreEventCard from "./explore-event-card.component.tsx";

type Props = {
    events: any[];
    styles: any;
};

const ExploreEventsComponent = ({ events, styles }: Props) => {

    const renderLargeCard = ({ item }: { item: any }) => (
        <ExploreEventCard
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
        <View>
            {/* Header */}
            <View style={[styles.categoryHeader]}>
                <Text style={styles.sectionTitle}>Explore Événements </Text>
                <TouchableOpacity>
                    <Text style={[styles.viewAll, globalStyle.mt20]}>Voir tout</Text>
                </TouchableOpacity>
            </View>

            {/* Slider */}
            <View style={[globalStyle.nmt20]}>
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

export default ExploreEventsComponent;
