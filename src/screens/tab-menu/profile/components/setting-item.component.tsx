import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

interface Props {
    label: string;
}

const SettingsItem: React.FC<Props> = ({ label }) => (
    <TouchableOpacity style={styles.item}>
        <Text style={styles.label}>{label}</Text>
    </TouchableOpacity>
);

const styles = StyleSheet.create({
    item: { paddingVertical: 15, paddingHorizontal: 20, borderBottomWidth: 1, borderColor: '#eee' },
    label: { fontSize: 16 },
});

export default SettingsItem;