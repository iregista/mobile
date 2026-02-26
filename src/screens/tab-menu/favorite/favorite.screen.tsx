import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    Image,
    TouchableOpacity,
} from 'react-native';

const unreadData = [
    {
        id: '1',
        name: 'Micheal Ulasi',
        action: 'started following you',
        time: 'Just now',
        avatar: 'https://i.pravatar.cc/100?img=12',
        type: 'info',
    },
    {
        id: '2',
        name: 'David Silbia',
        action: 'invite you on',
        target: 'Dribbble Design meetup 2022',
        time: '1 min ago',
        avatar: 'https://i.pravatar.cc/100?img=32',
        type: 'invite',
    },
];

const yesterdayData = [
    {
        id: '3',
        name: 'Micheal Ulasi',
        action: 'commented on your',
        target: 'SAAS Mobile App...',
        time: '10 hr ago',
        avatar: 'https://i.pravatar.cc/100?img=14',
        type: 'info',
    },
    {
        id: '4',
        name: 'Jhon Wick',
        action: 'invite you on',
        target: 'Basketball Final Match',
        time: '1 min ago',
        avatar: 'https://i.pravatar.cc/100?img=22',
        type: 'invite',
    },
    {
        id: '5',
        name: 'Roman Kutepov',
        action: 'liked your',
        target: 'SAAS mobile app design',
        time: '10 hr ago',
        avatar: 'https://i.pravatar.cc/100?img=45',
        type: 'info',
    },
];

export  function FavoriteScreen() {
    const renderItem = ({ item }: any) => (
        <View style={styles.card}>
            <Image source={{ uri: item.avatar }} style={styles.avatar} />

            <View style={styles.content}>
                <Text style={styles.text}>
                    <Text style={styles.name}>{item.name} </Text>
                    {item.action}{' '}
                    {item.target && (
                        <Text style={styles.target}>{item.target}</Text>
                    )}
                </Text>

                <Text style={styles.time}>{item.time}</Text>

                {item.type === 'invite' && (
                    <View style={styles.actions}>
                        <TouchableOpacity style={styles.reject}>
                            <Text style={styles.rejectText}>Reject</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.accept}>
                            <Text style={styles.acceptText}>Accept</Text>
                        </TouchableOpacity>
                    </View>
                )}
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            {/* HEADER */}
            <View style={styles.header}>
                <TouchableOpacity>
                    <Text style={styles.icon}>‹</Text>
                </TouchableOpacity>

                <Text style={styles.title}>Notification</Text>

                <View style={styles.headerRight}>
                    <Text style={styles.icon}>🔍</Text>
                    <Text style={styles.icon}>⋮</Text>
                </View>
            </View>

            {/* UNREAD */}
            <Text style={styles.section}>
                Unread <Text style={styles.count}>2</Text>
            </Text>

            <FlatList
                data={unreadData}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                scrollEnabled={false}
            />

            {/* YESTERDAY */}
            <Text style={[styles.section, { marginTop: 20 }]}>
                Yesterday <Text style={styles.count}>17</Text>
            </Text>

            <FlatList
                data={yesterdayData}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                scrollEnabled={false}
            />
        </View>
    );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F8F8',
        paddingHorizontal: 16,
    },

    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 14,
    },

    headerRight: {
        flexDirection: 'row',
        gap: 14,
    },

    icon: {
        fontSize: 20,
        color: '#333',
    },

    title: {
        fontSize: 18,
        fontWeight: '700',
        color: '#111',
    },

    section: {
        marginVertical: 12,
        fontSize: 14,
        fontWeight: '600',
        color: '#333',
    },

    count: {
        color: '#FF7A00',
    },

    card: {
        flexDirection: 'row',
        backgroundColor: '#FFF',
        padding: 12,
        borderRadius: 16,
        marginBottom: 12,
    },

    avatar: {
        width: 44,
        height: 44,
        borderRadius: 22,
        marginRight: 10,
    },

    content: {
        flex: 1,
    },

    text: {
        fontSize: 13,
        color: '#555',
    },

    name: {
        fontWeight: '700',
        color: '#111',
    },

    target: {
        fontWeight: '600',
        color: '#111',
    },

    time: {
        fontSize: 11,
        color: '#999',
        marginTop: 4,
    },

    actions: {
        flexDirection: 'row',
        marginTop: 10,
        gap: 10,
    },

    reject: {
        backgroundColor: '#FFE5D6',
        paddingVertical: 6,
        paddingHorizontal: 16,
        borderRadius: 20,
    },

    rejectText: {
        color: '#FF7A00',
        fontWeight: '600',
        fontSize: 12,
    },

    accept: {
        backgroundColor: '#FF7A00',
        paddingVertical: 6,
        paddingHorizontal: 18,
        borderRadius: 20,
    },

    acceptText: {
        color: '#FFF',
        fontWeight: '600',
        fontSize: 12,
    },
});
