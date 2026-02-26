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
} from 'react-native';

import { useThemeColorsHooks } from '../../../hooks/useThemeColors.hooks.tsx';
import { DryInputText } from "../../../components/dry-input-text.tsx";
import { DryInputEmail } from "../../../components/dry-input-email.tsx";
import { DryInputPhone } from "../../../components/dry-input-phone.tsx";
import { DryTextArea } from "../../../components/dry-textarea.tsx";
import { DryRadio } from "../../../components/dry-radio.tsx";
import { DrySelect } from "../../../components/dry-select.tsx";
import { URL_API } from "../../../config/api.route.tsx";
import DryRemixIcon from "../../../components/dry-remix-icon.tsx";
import { useNavigation, useRoute } from "@react-navigation/core";
import { DryRow } from "../../../components/dry-row.tsx";
import globalStyle from "../../../assets/styles/global.style.tsx";
import {DryCheckbox} from "../../../components/dry-checkbox.tsx";

export default function EventRegisterScreen() {

    const COLORS: any = useThemeColorsHooks();
    const navigation : any = useNavigation();
    const route: any = useRoute();
    const { eventReceive } = route.params;

    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState<Record<string, any>>({});

    /* =========================
       UPDATE FIELD (SAFE)
    ========================= */
    const updateField = (id: string, value: any) => {
        console.log(id);
        console.log(value);
        setFormData(prev => ({
            ...prev,
            [id]: value,
        }));
    };

    /* =========================
       RENDER QUESTION
    ========================= */
    const renderQuestion = (q: any) => {

        const fieldValue = formData[q._id];

        switch (q.typeQuestion.slug) {

            case 'text':
            case 'date':
                return (
                    <DryInputText
                        label={q.label}
                        value={fieldValue || ''}
                        onChange={(v: string) => updateField(q._id, v)}
                        placeholder={q.label}
                    />
                );

            case 'email':
                return (
                    <DryInputEmail
                        label={q.label}
                        value={fieldValue || ''}
                        onChange={(v: string) => updateField(q._id, v)}
                    />
                );

            case 'telephone':
                return (
                    <DryInputPhone
                        label={q.label}
                        value={fieldValue || ''}
                        onChange={(v: string) => updateField(q._id, v)}
                    />
                );

            case 'textarea':
                return (
                    <DryTextArea
                        label={q.label}
                        value={fieldValue || ''}
                        onChange={(v: string) => updateField(q._id, v)}
                        placeholder={q.label}
                    />
                );

            case 'choix-unique-radio':
                // 🔹 Transformer les options pour DryRadio

                const radioOptions = (q.options || []).map((o:any) => ({
                    label: o.label,
                    value: o.isCorrect, // "true" ou "false"
                }));


                return (
                    <DryRadio
                        label={q.label}
                        options={radioOptions}
                        value={formData[q._id] != null ? String(formData[q._id]) : ''}
                        onChange={(v: string) => updateField(q._id, v)}
                    />
                );


            case 'choix-multiple':
                const checkboxOptions = (q.options || []).map((o: any, index: number) => ({
                    label: o.label,
                    value: String(index), // 🔥 valeur UNIQUE
                }));
                return (
                    <DryCheckbox
                        label={q.label}
                        options={checkboxOptions}
                        value={Array.isArray(fieldValue) ? fieldValue : []}
                        onChange={(v: string[]) => updateField(q._id, v)}
                    />
                );

            case 'choix-unique':
            case 'select':
                return (
                    <DrySelect
                        label={q.label}
                        value={fieldValue ?? ''}    // 🔥 TOUJOURS string
                        onChange={(v) => updateField(q._id, v)}
                        options={q.options || []}
                        placeholder={q.label}
                    />
                );

            default:
                return (
                    <DryInputText
                        label={q.label}
                        value={fieldValue || ''}
                        onChange={(v: string) => updateField(q._id, v)}
                        placeholder={q.label}
                    />
                );
        }
    };

    /* =========================
       SUBMIT
    ========================= */
    const onSubmit = () => {

        console.log('PAYLOAD 👉', formData);
        const missing = eventReceive?.questions?.find((q: any) => {
            if (!q.isRequired) return false;

            const value = formData[q._id];

            if (Array.isArray(value)) {
                return value.length === 0;
            }

            return !value;
        });

        if (missing) {
            Alert.alert('Erreur', `Le champ "${missing.label}" est obligatoire`);
            return;
        }

        setLoading(true);

        const payload = {
            eventId: eventReceive._id,
            answers: formData,
        };

        console.log('PAYLOAD 👉', payload);

        onEventPayment()

        setTimeout(() => {
            setLoading(false);
            Alert.alert('Succès', 'Inscription réussie !');
        }, 1500);
    };

    /**
     * Payment event
     */
    const onEventPayment = () => {
        navigation.navigate('eventPayment', {
            eventReceive :eventReceive,
        });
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
                        <Text style={styles.subscriber}>Inscription à l'événement</Text>
                        <Text style={styles.headerTitle}>{eventReceive?.label}</Text>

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

                {/* ================= FORM ================= */}
                <View style={styles.form}>
                    {eventReceive?.questions
                        ?.sort((a: any, b: any) => a.order - b.order)
                        .map((q: any) => (
                            <View key={q._id}>
                                {renderQuestion(q)}
                            </View>
                        ))}

                    <View >
                        <TouchableOpacity style={styles.ticketButton} onPress={onSubmit}>
                            <Text style={styles.ticketText}>Valider</Text>
                        </TouchableOpacity>
                    </View>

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
        borderTopWidth: 5,
        borderColor: "#a8a8a8",
        borderBottomLeftRadius: 50,
        borderBottomRightRadius: 50,
        overflow: 'hidden',
    },

    overlay: {
        backgroundColor: 'rgba(0,0,0,0.7)',
        paddingVertical: 40,
        paddingHorizontal: 20,
        height: 290,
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

    subscriber: {
        color: 'white',
        fontSize: 16,
    },

    headerTitle: {
        fontSize: 28,
        fontWeight: '800',
        color: '#fff',
        marginBottom: 10,
    },

    subtitle: {
        fontSize: 14,
        color: '#eee',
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

    form: {
        paddingHorizontal: 20,
        marginTop: 30,
    },

    ticketButton: {
        flex: 1,
        backgroundColor: "#2a3c54",
        paddingVertical: 14,
        borderRadius: 14,
        alignItems: 'center',
    },

    ticketText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '500',
    },
});
