import React from 'react';
import { FlatList, Image, Text, TouchableOpacity, View } from 'react-native';
import globalStyle from '../../../../assets/styles/global.style';

type Props = {
    title?: string;
    events: any[];
    styles: any;
    onViewAll?: () => void;
};

const FeaturedEventsComponent = ({
                                     title = 'Événement à la une',
                                     events,
                                     styles,
                                     onViewAll,
                                 }: Props) => {

    const renderEventCard = ({ item }: { item: any }) => (
        <View style={styles.eventCard}>
            <Image source={item.image} style={styles.eventImage} />
            <View style={styles.eventInfo}>
                <Text style={styles.eventTitle}>{item.title}</Text>
                <Text style={styles.eventDetails}>
                    {item.date} • {item.location}
                </Text>
                <Text style={styles.eventTag}>{item.tag}</Text>
                <TouchableOpacity style={styles.joinButton}>
                    <Text style={styles.joinButtonText}>{item.status}</Text>
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <>
            <View style={[styles.categoryHeader, globalStyle.mt5]}>
                <Text style={styles.sectionTitle}>{title}</Text>
                <TouchableOpacity style={globalStyle.mt10} onPress={onViewAll}>
                    <Text style={[styles.viewAll, globalStyle.mt15]}>Voir tout</Text>
                </TouchableOpacity>
            </View>

            <View style={globalStyle.nmt10}>
                <FlatList
                    data={events}
                    keyExtractor={(item) => item.id}
                    renderItem={renderEventCard}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={globalStyle.ph15}
                />
            </View>
        </>
    );
};

export default FeaturedEventsComponent;
