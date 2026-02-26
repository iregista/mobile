import React from "react";
import { View, ActivityIndicator, StyleSheet } from "react-native";
import { useThemeColorsHooks } from "../hooks/useThemeColors.hooks";

interface LoaderProps {
    size?: "small" | "large";
    fullScreen?: boolean;
}

export default function Loader({
                                   size = "large",
                                   fullScreen = true,
                               }: LoaderProps) {
    const COLORS: any = useThemeColorsHooks();

    return (
        <View style={[styles.container, fullScreen && styles.fullScreen]}>
            <ActivityIndicator size={size} color={COLORS.primary} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        justifyContent: "center",
        alignItems: "center",
    },
    fullScreen: {
        flex: 1,
    },
});
