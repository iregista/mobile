import React from 'react';
import { FlatList, Image, Text, TouchableOpacity, View } from 'react-native';
import globalStyle from '../../../../assets/styles/global.style';

type EventItem = {
    id: string;
    title: string;
    image: any;
};

type Props = {
    events: EventItem[];
    styles: any;
    onViewAll?: () => void;
};

const RecommendedEventsComponent = ({ events, styles, onViewAll }: Props) => {

    const renderItem = ({ item }: { item: EventItem }) => (
        <View style={styles.smallCard}>
            <Image source={item.image} style={styles.smallImage} />
            <View style={[globalStyle.ph10, globalStyle.pv10]}>
                <Text style={styles.eventTitle}>{item.title}</Text>
            </View>

        </View>
    );

    return (
        <View style={globalStyle.nmt20}>
            <View style={styles.categoryHeader}>
                <Text style={styles.sectionTitle}>Recommander pour toi</Text>

                <TouchableOpacity onPress={onViewAll}>
                    <Text style={[styles.viewAll, globalStyle.mt30]}>
                        Voir tout
                    </Text>
                </TouchableOpacity>
            </View>

            <View style={globalStyle.nmt10}>
                <FlatList
                    data={events}
                    keyExtractor={(item) => item.id}
                    renderItem={renderItem}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={globalStyle.ph15}
                />
            </View>
        </View>
    );
};

export default RecommendedEventsComponent;
