import React from 'react';
import { FlatList, Image, Text, TouchableOpacity, View } from 'react-native';
import globalStyle from '../../../../assets/styles/global.style';

type EventItem = {
    id: string;
    title: string;
    date: string;
    location: string;
    image: any;
};

type Props = {
    events: EventItem[];
    styles: any;
    onViewAll?: () => void;
};

const DontMissEventsComponent = ({ events, styles, onViewAll }: Props) => {

    const renderItem = ({ item }: { item: EventItem }) => (
        <View style={styles.listCard}>
            <Image source={item.image} style={styles.listImage} />
            <View>
                <Text style={styles.eventTitle}>{item.title}</Text>
                <Text style={styles.eventDetails}>
                    {item.date} • {item.location}
                </Text>
            </View>
        </View>
    );

    return (
        <View style={globalStyle.mt30}>
            <View style={styles.categoryHeader}>
                <Text style={[styles.sectionTitle, globalStyle.nmt5]}>
                    À ne pas manquer
                </Text>

                <TouchableOpacity onPress={onViewAll}>
                    <Text style={[styles.viewAll, globalStyle.nmt10]}>
                        Voir tout
                    </Text>
                </TouchableOpacity>
            </View>

            <View style={globalStyle.nmt10}>
                <FlatList
                    data={events}
                    keyExtractor={(item) => item.id}
                    renderItem={renderItem}
                    contentContainerStyle={{ paddingHorizontal: 12 }}
                />
            </View>
        </View>
    );
};

export default DontMissEventsComponent;
