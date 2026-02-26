import React from "react";
import { Text, TouchableOpacity, TouchableOpacityProps } from "react-native";
import { ThemeStyle } from "../assets/styles/themeStyle.tsx";
import { useThemeColorsHooks } from "../hooks/useThemeColors.hooks";

interface DryButtonProps extends TouchableOpacityProps {
    title: string;
}

export default function DryButton({ title, style, ...rest }: DryButtonProps) {
    const COLORS: any = useThemeColorsHooks();
    const styles = ThemeStyle(COLORS);

    return (
        <TouchableOpacity
            style={[styles.joinButton, style]}
            {...rest} // permet de passer onPress, disabled, etc.
        >
            <Text style={styles.joinButtonText}>{title}</Text>
        </TouchableOpacity>
    );
}

/**
 * USE

 <DryButton
 title="Rejoindre"
 onPress={() => console.log("Button pressed!")}
 />

 <DryButton
 title="Annuler"
 style={{ backgroundColor: COLORS.gray }}
 onPress={handleCancel}
 />

 */