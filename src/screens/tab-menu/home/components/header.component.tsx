import React from 'react';
import {Image, StyleSheet, View} from 'react-native';
import {DryRow} from "../../../../components/dry-row.tsx";
import NotificationBell from "./notification-belle-icon.component.tsx";
import DryButton from "../../../../components/dry-button.tsx";
import globalStyle from "../../../../assets/styles/global.style.tsx";
import {useThemeColorsHooks} from "../../../../hooks/useThemeColors.hooks.tsx";

export default function HeaderComponent() {
    const COLORS: any = useThemeColorsHooks();
    return (
        <View style={styles.containerHeader}>
            {/* Logo */}
            <Image
                style={styles.logo}
                source={require('@assets/images/logoiregista.png')}
            />

            {/* Bloc profil + notification */}
            <View style={styles.rightSection}>
                <DryRow gap={15}>

                    <DryButton
                        title="Créér un Event"
                        style={[globalStyle.ph15, globalStyle.pv10, {backgroundColor:COLORS.secondary}]}
                        onPress={() => console.log("Button pressed!")}
                    />
                    <NotificationBell count={3} />


                </DryRow>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    containerHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 10,
        marginBottom:15,
        backgroundColor: '#fff',
    },
    logo: {
        width: 120,
        height: 40,
        resizeMode: 'contain',
    },
    rightSection: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    profileImage: {
        width: 40,
        height: 40,
        borderRadius: 20,
    },
});