import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import DryRemixIcon from "../../../../components/dry-remix-icon.tsx";
import {COLORS_DARK} from "../../../../constants";

type Props = {
    image: any;
    dateMonth: string;
    dateDay: string;
    location: string;
    title: string;
    description: string;
    price: string;
};

const EventCard = ({
                       image,
                       dateMonth,
                       dateDay,
                       location,
                       title,
                       description,
                       price,
                   }: Props) => {
    return (
        <View style={styles.card}>
            {/* Image */}
            <Image source={image} style={styles.image} />

            {/* Content */}
            <View style={styles.content}>
                {/* Date */}
                <View style={styles.dateBox}>
                    <Text style={styles.month}>12 Dec 2025{dateMonth}</Text>
                    <Text style={styles.day}>Lundi{dateDay}</Text>
                </View>

                {/* Infos */}
                <View style={styles.info}>
                    <View style={styles.locationRow}>
                        <DryRemixIcon name="ri-map-pin-line" size={14} color="#8E8E93" />
                        <Text style={styles.location}>{location}</Text>
                    </View>

                    <Text style={styles.title}>{title}</Text>
                    <Text style={styles.description}>festinal test dans un endroit bien precis{description}</Text>
                    <Text style={styles.price}>20.000 xaf{price}</Text>
                </View>
            </View>
        </View>
    );
};

export default EventCard;


const styles = StyleSheet.create({
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        width: 280,
        marginRight: 16,
        borderWidth: 1,
        borderColor: COLORS_DARK.lightGray,
        overflow: 'hidden',
    },
    image: {
        width: '100%',
        height: 160,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
    },
    content: {
        flexDirection: 'row',
        padding: 14,
    },
    dateBox: {
        alignItems: 'center',
        marginRight: 14,
        borderRightWidth: 1,
        borderRightColor: '#EEE',
        paddingRight: 12,
    },
    month: {
        fontSize: 12,
        color: '#8E8E93',
        fontWeight: '600',
    },
    day: {
        fontSize: 20,
        fontWeight: '700',
        color: '#000',
    },
    info: {
        flex: 1,
    },
    locationRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
    },
    location: {
        fontSize: 12,
        color: '#8E8E93',
        marginLeft: 4,
    },
    title: {
        fontSize: 16,
        fontWeight: '700',
        color: '#000',
        marginBottom: 4,
    },
    description: {
        fontSize: 12,
        color: '#6C6C70',
        marginBottom: 8,
    },
    price: {
        fontSize: 12,
        fontWeight: '600',
        color: '#007AFF',
    },
});
