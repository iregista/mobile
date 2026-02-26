import React from 'react';
import {View, Text, Image, TouchableOpacity, StyleSheet} from 'react-native';
import globalStyle from '../../../../assets/styles/global.style';

type Props = {
    event: {
        day: string;
        month: string;
        year: string;
        category: string;
        online: boolean;
        title: string;
        time: string;
        image: string;
    };
};

const TopEvent = ({event}: Props) => {
    return (
        <View style={[globalStyle.ph10, globalStyle.mt15]}>
            <View style={styles.featuredCard}>

                <View style={styles.featuredRow}>

                    {/* DATE BADGE */}
                    <View style={styles.dateBadge}>
                        <Text style={styles.dateDay}>{event.day}</Text>
                        <Text style={styles.dateMonth}>{event.month}</Text>
                        <Text style={styles.dateYear}>{event.year}</Text>
                    </View>

                    {/* CONTENT */}
                    <View style={styles.featuredContent}>
                        <View style={styles.featuredTop}>
                            <Text style={styles.badge}>{event.category}</Text>
                            {event.online && (
                                <Text style={styles.online}>● Online</Text>
                            )}
                        </View>

                        <Text style={styles.title}>{event.title}</Text>

                        <Text style={styles.time}>{event.time}</Text>

                        <View style={styles.footer}>
                            <View style={styles.avatars}>
                                {[1, 2, 3].map((i) => (
                                    <Image
                                        key={i}
                                        source={{uri: `https://i.pravatar.cc/30?img=${i}`}}
                                        style={styles.avatar}
                                    />
                                ))}
                                <Text style={styles.followers}>+2534 followers</Text>
                            </View>

                            <TouchableOpacity style={styles.joinButton}>
                                <Text style={styles.joinText}>Join Event</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>

                {/* IMAGE */}
                <Image
                    source={{uri: event.image}}
                    style={styles.featuredImage}
                />
            </View>
        </View>
    );
};

export default TopEvent;


const styles = StyleSheet.create({
    featuredCard: {
        backgroundColor: '#E65A3B',
        borderRadius: 24,
        padding: 16,
    },

    featuredRow: {
        flexDirection: 'row',
        marginBottom: 14,
    },

    dateBadge: {
        backgroundColor: '#FFF',
        borderRadius: 16,
        paddingVertical: 12,
        paddingHorizontal: 14,
        alignItems: 'center',
        marginRight: 14,
    },

    dateDay: {
        fontSize: 22,
        fontWeight: '700',
        color: '#E65A3B',
    },

    dateMonth: {
        fontSize: 13,
        fontWeight: '600',
        color: '#333',
    },

    dateYear: {
        fontSize: 11,
        color: '#777',
    },

    featuredContent: {
        flex: 1,
    },

    featuredTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 6,
    },

    badge: {
        fontSize: 12,
        color: '#FFF',
        backgroundColor: 'rgba(255,255,255,0.25)',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },

    online: {
        color: '#7CFF6B',
        fontSize: 12,
        fontWeight: '600',
    },

    title: {
        fontSize: 16,
        fontWeight: '700',
        color: '#FFF',
        marginVertical: 6,
    },

    time: {
        fontSize: 12,
        color: '#FFE2DC',
    },

    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 10,
    },

    avatars: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    avatar: {
        width: 26,
        height: 26,
        borderRadius: 13,
        marginRight: -8,
        borderWidth: 1,
        borderColor: '#FFF',
    },

    followers: {
        marginLeft: 12,
        color: '#FFF',
        fontSize: 11,
    },

    joinButton: {
        backgroundColor: '#FFF',
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 20,
    },

    joinText: {
        color: '#E65A3B',
        fontWeight: '700',
        fontSize: 12,
    },

    featuredImage: {
        width: '100%',
        height: 180,
        borderRadius: 18,
        marginTop: 10,
    },
});
