import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';

import {EventInterface} from "../../../../store/entities/event/event.interface.tsx";
import {useThemeColorsHooks} from "../../../../hooks/useThemeColors.hooks.tsx";
import {SearchStyle} from "../search.style.tsx";
import globalStyle from "../../../../assets/styles/global.style.tsx";
import {DryRow} from "../../../../components/dry-row.tsx";
import DryRemixIcon from "../../../../components/dry-remix-icon.tsx";
import {DryDatePipe} from "../../../../utils/dry-date-pipe.utils.tsx";
import {URL_API} from "../../../../config/api.route.tsx";
import {useNavigation} from "@react-navigation/core";

export const SearchEventCardComponent = ({ event }: { event: EventInterface }) => {

    const COLORS : any = useThemeColorsHooks();
    const styles: any = SearchStyle(COLORS);
    const navigation : any = useNavigation();

    const handleEventDetail = () => {
        navigation.navigate('eventDetail', {
            eventReceive :event,
        });
    };

    return (
        <TouchableOpacity activeOpacity={0.9} style={styles.card}>
            <View style={styles.cardImageWrap}>
                <Image
                    style={styles.cardImage}
                    source={{
                        uri: event?.image
                            ? `${URL_API.baseUrlFiles}iregista/event/${event.image?.nameFile}`
                            : 'https://iregista-web.coryas.pro/assets/images/blog/taptap.png',
                    }}
                />

                {event.category && (
                    <View style={styles.badge}>
                        <Text style={styles.badgeText}>{event.category.label}</Text>
                    </View>
                )}
            </View>
            <View style={[globalStyle.ph10, globalStyle.mt10]}>
                <Text style={styles.titleEvent}>{event.label}</Text>
            </View>
            <View style={styles.cardContent}>
                <View style={styles.cardHeaderRow}>

                    <DryRow>
                        <DryRemixIcon name={'ri-price-tag-3-line'} size={16} color={COLORS.primary} />
                        <Text style={[styles.price, globalStyle.ml5]}>
                            {event.isFree === 'Oui' ? (
                                'Gratuit'
                            ) : event.ticketsOptions?.[0]?.price != null ? (
                                <>
                                    <Text>{event.ticketsOptions[0].price}</Text>
                                    <Text style={styles.currency}> {event.currency}</Text>
                                    <Text style={styles.period}> / {event.ticketsOptions[0].label}</Text>
                                </>
                            ) : (
                                '—'
                            )}
                        </Text>
                    </DryRow>
                    <TouchableOpacity>
                        <DryRow>
                            <DryRemixIcon name={'ri-map-pin-line'} size={16} color={COLORS.primary} />
                            <Text style={[globalStyle.ml5, globalStyle.fw600]}>{event.city.label}</Text>
                        </DryRow>

                    </TouchableOpacity>
                </View>

                <Text style={styles.address}>{event.description}</Text>

                <View style={styles.metaRow}>

                    <View style={styles.metaItem}>
                        <DryRemixIcon name={'ri-calendar-2-line'} size={16} color={COLORS.primary} />
                        <Text style={styles.metaText}>{DryDatePipe(event.dateEvent, 'datetime')} </Text>
                    </View>
                    <View style={styles.dot} />
                    <View style={styles.metaItem}>
                        <DryRemixIcon name={'ri-group-line'} size={16} color={COLORS.primary} />
                        <Text style={styles.metaText}>{event.participantNumber} Max.</Text>
                    </View>
                    <View style={styles.dot} />
                    <View style={styles.metaItem}>
                        <Text style={styles.metaText}>Code:</Text>
                        <Text style={[globalStyle.fw700, {color:COLORS.primary}]}>{event.codeEvent}</Text>
                    </View>
                </View>

                <View style={[styles.footerRow, globalStyle.mb10]}>
                    <View style={styles.listedTag}>
                        {/*<View style={styles.dotSmall} />*/}
                        {/*<Text style={styles.listedText}>Listed {event.listedAgo}</Text>*/}
                    </View>
                    <TouchableOpacity style={styles.contactBtn} onPress={handleEventDetail}>
                        <DryRemixIcon name={'ri-brush-ai-3-line'} size={16} color={COLORS.white} />
                        <Text style={styles.contactText}>S'inscrire</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </TouchableOpacity>
    );
};