import React, { useState } from 'react';
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    View,
    ImageBackground,
    TouchableOpacity,
    TextInput,
} from 'react-native';

import { useThemeColorsHooks } from '../../../hooks/useThemeColors.hooks.tsx';
import { URL_API } from "../../../config/api.route.tsx";
import DryRemixIcon from "../../../components/dry-remix-icon.tsx";
import { useNavigation, useRoute } from "@react-navigation/core";
import {DryRow} from "../../../components/dry-row.tsx";
import globalStyle from "../../../assets/styles/global.style.tsx";

export default function EventPaymentScreen() {

    const COLORS: any = useThemeColorsHooks();
    const navigation = useNavigation();
    const route: any = useRoute();
    const { eventReceive } = route.params;

    const [loading, setLoading] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState<string | null>(null);

    const [paymentData, setPaymentData] = useState({
        phone: '',
        cardNumber: '',
        expiry: '',
        cvv: '',
    });

    /* =========================
       ACTIONS
    ========================= */
    const payNow = () => {
        if (!paymentMethod) {
            Alert.alert('Erreur', 'Veuillez sélectionner un moyen de paiement');
            return;
        }

        if (
            (paymentMethod === 'mobile-money' || paymentMethod === 'airtel-money') &&
            !paymentData.phone
        ) {
            Alert.alert('Erreur', 'Veuillez renseigner le numéro de téléphone');
            return;
        }

        if (
            paymentMethod === 'visa' &&
            (!paymentData.cardNumber || !paymentData.expiry || !paymentData.cvv)
        ) {
            Alert.alert('Erreur', 'Veuillez renseigner toutes les informations de la carte');
            return;
        }

        setLoading(true);

        const payload = {
            eventId: eventReceive._id,
            paymentMethod,
            paymentData,
        };

        console.log('PAYMENT PAYLOAD 👉', payload);

        setTimeout(() => {
            setLoading(false);
            Alert.alert('Succès', 'Paiement lancé avec succès');
        }, 1500);
    };

    const payLater = () => {
        Alert.alert('Info', 'Vous pourrez payer plus tard');
        navigation.goBack();
    };

    /* =========================
       UI
    ========================= */
    return (
        <KeyboardAvoidingView
            style={{ flex: 1, backgroundColor: COLORS.background }}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <ScrollView contentContainerStyle={styles.container}>

                {/* ================= HEADER ================= */}
                <ImageBackground
                    source={{
                        uri: eventReceive?.image
                            ? `${URL_API.baseUrlFiles}iregista/event/${eventReceive.image?.nameFile}`
                            : 'https://iregista-web.coryas.pro/assets/images/blog/taptap.png',
                    }}
                    resizeMode="cover"
                    style={styles.header}
                >
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={() => navigation.goBack()}
                    >
                        <DryRemixIcon
                            name="ri-arrow-left-line"
                            size={26}
                            color={COLORS.white}
                        />
                    </TouchableOpacity>

                    <View style={styles.overlay}>
                        <Text style={styles.headerTitle}>Paiement</Text>
                        <Text style={styles.subtitle}>{eventReceive?.label}</Text>

                        <DryRow>
                            <DryRemixIcon name="ri-map-pin-line" size={16} color={COLORS.white} />
                            <Text style={[styles.subtitle, globalStyle.ml5]}>
                                {eventReceive.city?.label} / {eventReceive.country?.label}
                            </Text>
                        </DryRow>

                        <View style={[styles.badge, globalStyle.mt5]}>
                            <Text style={styles.badgeText}>
                                {eventReceive.category?.label}
                            </Text>
                        </View>
                    </View>
                </ImageBackground>

                {/* ================= CONTENT ================= */}
                <View style={styles.form}>

                    <Text style={styles.sectionTitle}>Choisir un moyen de paiement</Text>

                    {/* ===== PAYMENT METHODS GRID ===== */}
                    <View style={styles.paymentGrid}>
                        {[
                            { key: 'mobile-money', label: 'Mobile Money', icon: 'ri-smartphone-line' },
                            { key: 'airtel-money', label: 'Airtel Money', icon: 'ri-signal-tower-line' },
                            { key: 'visa', label: 'Carte Visa', icon: 'ri-bank-card-line' },
                        ].map(pm => (
                            <TouchableOpacity
                                key={pm.key}
                                style={[
                                    styles.paymentOption,
                                    paymentMethod === pm.key && styles.paymentOptionActive,
                                ]}
                                onPress={() => setPaymentMethod(pm.key)}
                            >
                                <DryRemixIcon
                                    name={pm.icon}
                                    size={22}
                                    color={paymentMethod === pm.key ? '#fff' : '#333'}
                                />
                                <Text
                                    style={[
                                        styles.paymentText,
                                        paymentMethod === pm.key && { color: '#fff' },
                                    ]}
                                >
                                    {pm.label}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    {/* ===== DYNAMIC FIELDS ===== */}
                    {(paymentMethod === 'mobile-money' || paymentMethod === 'airtel-money') && (
                        <View style={styles.paymentFields}>
                            <Text style={styles.fieldLabel}>Numéro de téléphone</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="Ex : 0990000000"
                                keyboardType="phone-pad"
                                value={paymentData.phone}
                                onChangeText={v => setPaymentData({ ...paymentData, phone: v })}
                            />
                        </View>
                    )}

                    {paymentMethod === 'visa' && (
                        <View style={styles.paymentFields}>
                            <Text style={styles.fieldLabel}>Numéro de carte</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="1234 5678 9012 3456"
                                keyboardType="numeric"
                                value={paymentData.cardNumber}
                                onChangeText={v => setPaymentData({ ...paymentData, cardNumber: v })}
                            />

                            <View style={styles.row}>
                                <TextInput
                                    style={[styles.input, styles.halfInput]}
                                    placeholder="MM/AA"
                                    value={paymentData.expiry}
                                    onChangeText={v => setPaymentData({ ...paymentData, expiry: v })}
                                />
                                <TextInput
                                    style={[styles.input, styles.halfInput]}
                                    placeholder="CVV"
                                    keyboardType="numeric"
                                    secureTextEntry
                                    value={paymentData.cvv}
                                    onChangeText={v => setPaymentData({ ...paymentData, cvv: v })}
                                />
                            </View>
                        </View>
                    )}

                    {/* ===== BUTTONS ===== */}
                    <TouchableOpacity style={styles.payButton} onPress={payNow} disabled={loading}>
                        <Text style={styles.payText}>
                            {loading ? 'Traitement...' : 'Payer maintenant'}
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.laterButton} onPress={payLater}>
                        <Text style={styles.laterText}>Payer plus tard</Text>
                    </TouchableOpacity>

                </View>

            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingBottom: 40,
    },

    header: {
        borderBottomLeftRadius: 50,
        borderBottomRightRadius: 50,
        overflow: 'hidden',
    },

    overlay: {
        backgroundColor: 'rgba(0,0,0,0.7)',
        padding: 30,
        height: 320,
        justifyContent: 'flex-end',
    },

    backButton: {
        position: 'absolute',
        top: 15,
        left: 15,
        zIndex: 10,
        backgroundColor: 'rgba(0,0,0,0.35)',
        borderRadius: 20,
        padding: 8,
    },

    headerTitle: {
        fontSize: 28,
        fontWeight: '800',
        color: '#fff',
    },

    subtitle: {
        fontSize: 14,
        color: '#eee',
        marginTop:20
    },

    form: {
        paddingHorizontal: 20,
        marginTop: 30,
    },

    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 15,
    },

    paymentGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },

    paymentOption: {
        width: '48%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 15,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: '#ddd',
        marginBottom: 12,
    },

    paymentOptionActive: {
        backgroundColor: '#2a3c54',
        borderColor: '#2a3c54',
    },

    paymentText: {
        marginLeft: 10,
        fontSize: 15,
        fontWeight: '600',
    },

    paymentFields: {
        marginTop: 10,
        marginBottom: 20,
    },

    fieldLabel: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 6,
    },

    input: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 12,
        padding: 12,
        marginBottom: 12,
    },

    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },

    halfInput: {
        width: '48%',
    },

    payButton: {
        marginTop: 10,
        backgroundColor: '#2a3c54',
        paddingVertical: 14,
        borderRadius: 14,
        alignItems: 'center',
    },

    payText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '700',
    },

    laterButton: {
        marginTop: 12,
        paddingVertical: 14,
        borderRadius: 14,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#2a3c54',
    },

    laterText: {
        color: '#2a3c54',
        fontSize: 16,
        fontWeight: '700',
    },
    badge: {
        alignSelf: 'flex-start',
        backgroundColor: '#FF6B6B',
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 12,
        marginBottom: 10,
    },

    badgeText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: '600',
    },
});
