import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import {DryRow} from "../../../../components/dry-row.tsx";
import DateTimePicker from '@react-native-community/datetimepicker';
import DryRemixIcon from "../../../../components/dry-remix-icon.tsx"; // si tu utilises react-native-community

export default function EventFilterSubScreen({ navigation } :{navigation: any}) {
    const [category, setCategory] = useState('');
    const [location, setLocation] = useState('');
    const [startDate, setStartDate] = useState<Date | null>(null);
    const [endDate, setEndDate] = useState<Date | null>(null);
    const [priceRange, setPriceRange] = useState('');

    const [showStartPicker, setShowStartPicker] = useState(false);
    const [showEndPicker, setShowEndPicker] = useState(false);

    return (
        <ScrollView style={styles.container}>
            {/* Retour */}
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                <DryRemixIcon name={"ri-arrow-left-line"} size={30} />
            </TouchableOpacity>

            <Text style={styles.title}>Filtrer les événements</Text>

            {/* Catégorie */}
            <Text style={styles.label}>Catégorie</Text>
            <DryRow gap={10}>
                {['Concert', 'Conférence', 'Sport', 'Festival'].map((c) => (
                    <TouchableOpacity
                        key={c}
                        style={[styles.chip, category === c && styles.chipActive]}
                        onPress={() => setCategory(c)}
                    >
                        <Text style={category === c ? styles.chipTextActive : styles.chipText}>{c}</Text>
                    </TouchableOpacity>
                ))}
            </DryRow>

            {/* Lieu (sélection simple) */}
            <Text style={styles.label}>Lieu</Text>
            <DryRow gap={10}>
                {['Brazzaville', 'Pointe-Noire', 'Kinshasa', 'Libreville'].map((city) => (
                    <TouchableOpacity
                        key={city}
                        style={[styles.chip, location === city && styles.chipActive]}
                        onPress={() => setLocation(city)}
                    >
                        <Text style={location === city ? styles.chipTextActive : styles.chipText}>{city}</Text>
                    </TouchableOpacity>
                ))}
            </DryRow>

            {/* Date période */}
            <Text style={styles.label}>Période</Text>
            <DryRow gap={10}>
                <TouchableOpacity style={styles.dateButton} onPress={() => setShowStartPicker(true)}>
                    <Text>{startDate ? startDate.toLocaleDateString() : "Date début"}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.dateButton} onPress={() => setShowEndPicker(true)}>
                    <Text>{endDate ? endDate.toLocaleDateString() : "Date fin"}</Text>
                </TouchableOpacity>
            </DryRow>

            {showStartPicker && (
                <DateTimePicker
                    value={startDate || new Date()}
                    mode="date"
                    display="default"
                    onChange={(event, selectedDate) => {
                        setShowStartPicker(false);
                        if (selectedDate) setStartDate(selectedDate);
                    }}
                />
            )}

            {showEndPicker && (
                <DateTimePicker
                    value={endDate || new Date()}
                    mode="date"
                    display="default"
                    onChange={(event, selectedDate) => {
                        setShowEndPicker(false);
                        if (selectedDate) setEndDate(selectedDate);
                    }}
                />
            )}

            {/* Prix */}
            <Text style={styles.label}>Prix</Text>
            <TextInput
                style={styles.input}
                placeholder="Ex: Gratuit, 0-50€"
                value={priceRange}
                onChangeText={setPriceRange}
            />

            {/* Boutons */}
            <View style={styles.actions}>
                <TouchableOpacity style={styles.resetButton} onPress={() => {
                    setCategory(''); setLocation(''); setStartDate(null); setEndDate(null); setPriceRange('');
                }}>
                    <Text style={styles.resetText}>Réinitialiser</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.applyButton} onPress={() => navigation.goBack()}>
                    <Text style={styles.applyText}>Appliquer</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 16, backgroundColor: '#fff' },
    backButton: { marginBottom: 10 },
    backText: { fontSize: 16, color: '#007AFF' },
    title: { fontSize: 20, fontWeight: 'bold', marginBottom: 20 },
    label: { fontSize: 14, fontWeight: '600', marginTop: 16, marginBottom: 6 },
    input: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        padding: 10,
    },
    chip: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 20,
        paddingVertical: 6,
        paddingHorizontal: 12,
    },
    chipActive: { backgroundColor: '#007AFF', borderColor: '#007AFF' },
    chipText: { color: '#333' },
    chipTextActive: { color: '#fff' },
    dateButton: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        padding: 10,
        minWidth: 100,
        alignItems: 'center',
    },
    actions: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 30 },
    resetButton: { padding: 12, borderRadius: 8, backgroundColor: '#eee' },
    resetText: { color: '#333' },
    applyButton: { padding: 12, borderRadius: 8, backgroundColor: '#007AFF' },
    applyText: { color: '#fff', fontWeight: 'bold' },
});