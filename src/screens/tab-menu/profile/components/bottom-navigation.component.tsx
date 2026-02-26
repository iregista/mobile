import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

interface Props {
    activeTab: string;
}

const BottomNavigation: React.FC<Props> = ({ activeTab }) => {
    const tabs = ['Home', 'Wishlist', 'Explore', 'Wallet', 'Profile'];
    return (
        <View style={styles.navBar}>
            {tabs.map((tab) => (
                <TouchableOpacity key={tab} style={styles.tab}>
                    <Text style={[styles.tabLabel, tab === activeTab && styles.active]}>{tab}</Text>
                </TouchableOpacity>
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    navBar: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        paddingVertical: 10,
        borderTopWidth: 1,
        borderColor: '#ddd',
        backgroundColor: '#fff',
    },
    tab: { alignItems: 'center' },
    tabLabel: { fontSize: 12, color: '#888' },
    active: { color: '#007bff' },
});

export default BottomNavigation;