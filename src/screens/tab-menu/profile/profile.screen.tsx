import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import ProfileHeader from './components/profile-header.component.tsx';
import SettingsItem from './components/setting-item.component.tsx';
import BottomNavigation from './components/bottom-navigation.component.tsx';

export function ProfileScreen() {
    return (
        <View style={styles.container}>
            <ScrollView>
                <ProfileHeader
                    name="Ryan Sterling"
                    memberId="1105486242"
                    membership="Standard Member"
                    avatarUrl="https://placekitten.com/200/200"
                />
                <Text style={styles.sectionTitle}>Mon compte</Text>
                {[
                    'Message',
                    'Fatwa',
                    'Mes événements',
                    'Notification',
                    'Agent Scan',
                    'Terms & Conditions',
                ].map((label, index) => (
                    <SettingsItem key={index} label={label} />
                ))}
            </ScrollView>
            <BottomNavigation activeTab="Profile" />
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    sectionTitle: { fontSize: 18, fontWeight: 'bold', margin: 20 },
});


