import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

interface Props {
    name: string;
    memberId: string;
    membership: string;
    avatarUrl: string;
}

const ProfileHeader: React.FC<Props> = ({ name, memberId, membership, avatarUrl }) => (
    <View style={styles.header}>
        <Image source={{ uri: avatarUrl }} style={styles.avatar} />
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.memberId}>ID: {memberId}</Text>
        <Text style={styles.badge}>{membership}</Text>
        <TouchableOpacity style={styles.editButton}>
            <Text style={styles.editText}>Se deconnecter</Text>
        </TouchableOpacity>
    </View>
);

const styles = StyleSheet.create({
    header: { alignItems: 'center', padding: 20 },
    avatar: { width: 80, height: 80, borderRadius: 40 },
    name: { fontSize: 20, fontWeight: 'bold', marginTop: 10 },
    memberId: { fontSize: 14, color: '#666' },
    badge: {
        backgroundColor: '#f5c518',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 12,
        marginTop: 8,
        fontSize: 12,
    },
    editButton: { position: 'absolute', top: 20, right: 20 },
    editText: { color: '#007bff' },
});

export default ProfileHeader;