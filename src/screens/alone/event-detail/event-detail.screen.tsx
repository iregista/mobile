import React, {useCallback, useState} from 'react';
import {Alert, Image, RefreshControl, ScrollView, Share, Text, TouchableOpacity, View} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/native';
import {URL_API} from "../../../config/api.route.tsx";
import {DryRow} from "../../../components/dry-row.tsx";
import DryRemixIcon from "../../../components/dry-remix-icon.tsx";
import {useThemeColorsHooks} from "../../../hooks/useThemeColors.hooks.tsx";
import globalStyle from "../../../assets/styles/global.style.tsx";
import {DryDatePipe} from "../../../utils/dry-date-pipe.utils.tsx";
import {EventDetailStyles} from "./event-detail.style.tsx";
import {useDispatch} from "react-redux";
import {getEventById} from "../../../store/entities/event/event.actions.tsx";
import {AppDispatch} from "../../../store";

export default function EventDetailScreen() {
    const navigation : any = useNavigation();
    const route: any = useRoute();
    const {eventReceive} = route.params;
    const [event, setEvent] = useState(eventReceive);
    const COLORS: any = useThemeColorsHooks();
    const styles= EventDetailStyles(COLORS);

    const [refreshing, setRefreshing] = useState(false);
    const dispatch = useDispatch<AppDispatch>();
   // const eventFromStore = useSelector((state: any) => state.event.currentEvent);

    /**
     * Refresh view Event
     */
    const onRefresh = useCallback(async () => {
        if (!eventReceive?._id) return;

        setRefreshing(true);
        try {
            // dispatch renvoie un AsyncThunkAction
            // unwrap() permet de récupérer directement le résultat ou de catcher l'erreur
            const result : any = await dispatch(getEventById({ id: eventReceive._id })).unwrap();
            setEvent(result.event);
        } catch (err) {
            console.error("Erreur lors du refresh :", err);
        } finally {
            setRefreshing(false);
        }
    }, [eventReceive?._id, dispatch]);


    /**
     * Share link event
     */
    const onEventShare = async () => {
        try {
            const url = `${WebLinkEvent}${event.codeEvent}`;
            const result = await Share.share({
                message: `Regarde cet événement sur iRegista : ${url}`,
                url: url,
                title: event.label,
            });

            if (result.action === Share.sharedAction) {
                if (result.activityType) {
                    console.log('Partagé via :', result.activityType);
                } else {
                    console.log('Événement partagé !');
                }
            } else if (result.action === Share.dismissedAction) {
                console.log('Partage annulé');
            }
        } catch (error: any) {
            Alert.alert('Erreur', 'Impossible de partager l’événement : ' + error.message);
        }
    };

    /**
     * Payment event
     */
    const onEventRegister = () => {
        navigation.navigate('eventRegister', {
            eventReceive :event,
        });
    };

    return (
        <View style={styles.container}>
            {/* HEADER IMAGE */}

            <View style={styles.imageWrapper}>
                <Image
                    source={{
                        uri: event?.image
                            ? `${URL_API.baseUrlFiles}iregista/event/${event.image?.nameFile}`
                            : 'https://iregista-web.coryas.pro/assets/images/blog/taptap.png',
                    }}
                    style={styles.headerImage}
                />

                {/* OVERLAY SOMBRE */}
                <View style={styles.overlay}/>

                {/* TEXTE */}
                <View style={styles.headerContentReturn}>
                    {/* BOUTON RETOUR */}
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={() => navigation.goBack()}
                    >
                        <DryRemixIcon name="ri-arrow-left-line" size={24} color={COLORS.white} />
                    </TouchableOpacity>
                </View>

                <View style={styles.headerContent}>
                    <Text style={styles.title}>{event.label}</Text>
                    <DryRow>
                        <DryRemixIcon name={'ri-map-pin-line'} size={16} color={COLORS.white}/>
                        <Text
                            style={[styles.subtitle, globalStyle.ml5]}>{event.city?.label} / {event.country?.label}</Text>
                    </DryRow>

                    <View style={[styles.badge, globalStyle.mt5]}>
                        <Text style={styles.badgeText}>{event.category.label}</Text>
                    </View>
                </View>
            </View>

            {/* CONTENT */}
            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}
                        refreshControl={
                <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }>
                {/* DATE */}
                <View style={styles.row}>
                    <View style={[globalStyle.ph20, globalStyle.pb10]}>
                        <DryRow gap={10}>
                            <DryRemixIcon name={'ri-calendar-todo-line'} size={25} color={COLORS.primary}/>
                            <DryRow gap={5}>
                                <Text style={styles.bold}>{DryDatePipe(event.dateEvent, 'longdate')}</Text>
                                <Text style={styles.muted}>à {DryDatePipe(event.dateEvent, 'time')}</Text>
                            </DryRow>
                        </DryRow>
                    </View>
                </View>


                {/* DETAILS */}
                <View style={styles.row}>
                    <View style={[globalStyle.ph20, globalStyle.pb10, globalStyle.nmt10]}>
                        <DryRow>
                            <DryRemixIcon name={'ri-calendar-todo-line'} size={20} color={COLORS.primary}/>
                            <Text style={[styles.bold, globalStyle.ml5]}>Description</Text>
                        </DryRow>

                        <View style={globalStyle.mt10}>
                            <Text style={styles.muted}>
                                {event.description}
                            </Text>
                        </View>
                    </View>
                </View>

                {/* DETAILS */}
                <View style={styles.row}>
                    <View style={[globalStyle.ph20, globalStyle.pb10, globalStyle.nmt10]}>
                        <DryRow>
                            <DryRemixIcon name={'ri-calendar-todo-line'} size={20} color={COLORS.primary}/>
                            <Text style={[styles.bold, globalStyle.ml5]}>Prix de billet</Text>
                        </DryRow>

                        <View style={globalStyle.mt10}>

                            {event.isFree === 'Oui' ? (
                                <Text style={[styles.price, globalStyle.ml5]}>
                                    Gratuit
                                </Text>
                            ) : event.ticketsOptions?.length ? (
                                <View style={globalStyle.ml5}>
                                    {event.ticketsOptions.map((ticket: any, index: number) => (
                                        <Text key={index} style={styles.price}>
                                            <Text>{ticket.price}</Text>
                                            <Text style={styles.currency}> {event.currency}</Text>
                                            <Text style={styles.period}> / {ticket.label}</Text>
                                        </Text>
                                    ))}
                                </View>
                            ) : (
                                <Text style={[styles.price, globalStyle.ml5]}>
                                    —
                                </Text>
                            )}
                        </View>

                    </View>
                </View>


                <View style={styles.row}>
                    <View style={[globalStyle.ph20, globalStyle.pb10, globalStyle.nmt10]}>

                        <DryRow>
                            <View>
                                <Image
                                    source={{
                                        uri: event?.qrcode
                                            ? `${URL_API.baseUrlFiles}iregista/qrcode/${event.qrcode}`
                                            : 'https://iregista-web.coryas.pro/assets/images/blog/taptap.png',
                                    }}
                                    style={styles.qrImage}
                                />
                            </View>
                            <View style={globalStyle.pl20}>
                                {/* DATE */}
                                <View style={styles.row}>
                                    <View style={[globalStyle.ph20, globalStyle.nmt10, globalStyle.pb10]}>
                                        <DryRow gap={10}>
                                            <DryRemixIcon name={'ri-hashtag'} size={25} color={COLORS.primary}/>
                                            <DryRow gap={2}>
                                                <Text>Code:</Text>
                                                <Text style={styles.bold}>{event.codeEvent}</Text>
                                            </DryRow>

                                        </DryRow>

                                    </View>
                                </View>

                                {/* DATE */}
                                <View style={styles.row}>
                                    <View style={[globalStyle.ph20, globalStyle.nmt10, globalStyle.pb10]}>
                                        <DryRow gap={15}>
                                            <DryRemixIcon name={'ri-group-fill'} size={20} color={COLORS.primary}/>
                                            <DryRow gap={2}>
                                                <Text>Participant Max:</Text>
                                                <Text style={styles.bold}>{event.participantNumber}</Text>
                                            </DryRow>

                                        </DryRow>

                                    </View>
                                </View>
                            </View>
                        </DryRow>

                    </View>
                </View>


                {/* ACTIONS */}
                <View style={[globalStyle.ph20, globalStyle.pb10, globalStyle.nmt10]}>
                    <View style={styles.footer}>

                        <TouchableOpacity style={styles.ticketButton} onPress={onEventRegister}>
                            <Text style={styles.ticketText}>Obtenir des billets</Text>
                        </TouchableOpacity>

                        {/*Like Event*/}
                        {/*<TouchableOpacity style={styles.iconButton}>*/}
                        {/*    <DryRemixIcon name={'ri-thumb-up-line'} size={22} color={COLORS.primary}/>*/}
                        {/*</TouchableOpacity>*/}

                        {/*Shared Event*/}
                        <TouchableOpacity style={styles.iconButton} onPress={onEventShare}>
                            <DryRemixIcon name={'ri-share-line'} size={22} color={COLORS.primary}/>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </View>
    );
}

