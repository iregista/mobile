
import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Image,
    FlatList,
    TouchableOpacity,
} from 'react-native';

const events = [
    {
        id: '1',
        title: 'International Band Music Concert 22',
        date: '12–15 October, 22',
        location: 'Mirpur Cricket Stadium, Dhaka',
        image:
            'https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2',
        members: 56,
    },
    {
        id: '2',
        title: 'Shere Bangla Band Music Concert',
        date: '25–27 October, 22',
        location: 'Mirpur Cricket Stadium, Dhaka',
        image:
            'https://images.unsplash.com/photo-1506157786151-b8491531f063',
        members: 48,
    },
];

export function TicketScreen() {
    const [tab, setTab] = useState<'upcoming' | 'past'>('upcoming');

    const renderEvent = ({ item }: any) => (
        <View style={styles.card}>
            <View>
                <Image source={{ uri: item.image }} style={styles.image} />
                <TouchableOpacity style={styles.heart}>
                    <Text style={{ fontSize: 18 }}>❤️</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.cardContent}>
                <Text style={styles.title}>{item.title}</Text>

                <View style={styles.row}>
                    <Text style={styles.icon}>📅</Text>
                    <Text style={styles.meta}>{item.date}</Text>
                </View>

                <View style={styles.row}>
                    <Text style={styles.icon}>📍</Text>
                    <Text style={styles.meta}>{item.location}</Text>
                </View>

                <View style={styles.footer}>
                    <View style={styles.members}>
                        <Image
                            source={{ uri: 'https://i.pravatar.cc/30?img=1' }}
                            style={styles.avatar}
                        />
                        <Image
                            source={{ uri: 'https://i.pravatar.cc/30?img=2' }}
                            style={styles.avatar}
                        />
                        <Text style={styles.memberText}>
                            {item.members}+ Members joined
                        </Text>
                    </View>

                    <TouchableOpacity style={styles.joinBtn}>
                        <Text style={styles.joinText}>JOIN NOW</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            {/* HEADER */}
            <View style={styles.header}>
                <Text style={styles.iconHeader}>‹</Text>
                <Text style={styles.headerTitle}>Events</Text>
                <View style={styles.headerRight}>
                    <Text style={styles.iconHeader}>🔍</Text>
                    <Text style={styles.iconHeader}>⋮</Text>
                </View>
            </View>

            {/* TABS */}
            <View style={styles.tabs}>
                <TouchableOpacity
                    style={[
                        styles.tab,
                        tab === 'upcoming' && styles.tabActive,
                    ]}
                    onPress={() => setTab('upcoming')}
                >
                    <Text
                        style={[
                            styles.tabText,
                            tab === 'upcoming' && styles.tabTextActive,
                        ]}
                    >
                        UPCOMING
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[
                        styles.tab,
                        tab === 'past' && styles.tabActive,
                    ]}
                    onPress={() => setTab('past')}
                >
                    <Text
                        style={[
                            styles.tabText,
                            tab === 'past' && styles.tabTextActive,
                        ]}
                    >
                        PAST EVENTS
                    </Text>
                </TouchableOpacity>
            </View>

            {/* LIST */}
            <FlatList
                data={events}
                renderItem={renderEvent}
                keyExtractor={(item) => item.id}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F6F6F6',
        paddingHorizontal: 16,
    },

    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 14,
    },

    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#111',
    },

    headerRight: {
        flexDirection: 'row',
        gap: 14,
    },

    iconHeader: {
        fontSize: 20,
    },

    tabs: {
        flexDirection: 'row',
        backgroundColor: '#EFEFEF',
        borderRadius: 30,
        padding: 4,
        marginBottom: 16,
    },

    tab: {
        flex: 1,
        paddingVertical: 10,
        borderRadius: 24,
        alignItems: 'center',
    },

    tabActive: {
        backgroundColor: '#FFF',
    },

    tabText: {
        fontSize: 12,
        color: '#999',
        fontWeight: '600',
    },

    tabTextActive: {
        color: '#FF7A00',
    },

    card: {
        backgroundColor: '#FFF',
        borderRadius: 20,
        marginBottom: 16,
        overflow: 'hidden',
    },

    image: {
        width: '100%',
        height: 180,
    },

    heart: {
        position: 'absolute',
        right: 12,
        top: 12,
        backgroundColor: '#FFF',
        borderRadius: 20,
        padding: 6,
    },

    cardContent: {
        padding: 14,
    },

    title: {
        fontSize: 15,
        fontWeight: '700',
        marginBottom: 8,
        color: '#111',
    },

    row: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
    },

    icon: {
        marginRight: 6,
    },

    meta: {
        fontSize: 12,
        color: '#666',
    },

    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 10,
    },

    members: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    avatar: {
        width: 22,
        height: 22,
        borderRadius: 11,
        marginRight: -8,
        borderWidth: 1,
        borderColor: '#FFF',
    },

    memberText: {
        marginLeft: 12,
        fontSize: 11,
        color: '#777',
    },

    joinBtn: {
        backgroundColor: '#1E1E1E',
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 20,
    },

    joinText: {
        color: '#FFF',
        fontSize: 12,
        fontWeight: '700',
    },
});
