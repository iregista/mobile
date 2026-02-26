import React from "react";
import { Text, View } from "react-native";
import { HomeStyles } from "./../home.style";
import { useThemeColorsHooks } from "../../../../hooks/useThemeColors.hooks";
import { useCurrentUser } from "../../../../hooks/useCurrentUser.hooks";
import DryLoader from "../../../../components/dry-loader.tsx";

export default function HomeWelcomeComponent() {
    const COLORS: any = useThemeColorsHooks();
    const styles = HomeStyles(COLORS);

    const { currentUser, loading } = useCurrentUser();

    if (loading) return <DryLoader />;

    // Déterminer le moment de la journée
    const hours = new Date().getHours();
    let timeGreeting = "Bonjour";

    if (hours >= 12 && hours < 18) {
        timeGreeting = "Bon après-midi";
    } else if (hours >= 18 || hours < 5) {
        timeGreeting = "Bonsoir";
    }

    const greetingText = currentUser
        ? `${timeGreeting}, ${currentUser.label ?? currentUser.username}!`
        : `${timeGreeting} et Bienvenue`;

    const subGreetingText = currentUser
        ? "Prêt à découvrir et organiser vos événements aujourd’hui ?"
        : "Prêt à découvrir et organiser vos événements aujourd’hui";

    return (
        <View style={styles.header}>
            <View>
                <Text style={styles.greeting}>{greetingText}</Text>
                <Text style={styles.subGreeting}>{subGreetingText}</Text>
            </View>
        </View>
    );
}