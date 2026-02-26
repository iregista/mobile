import { useColorScheme } from 'react-native';
import { COLORS_DARK, COLORS_LIGHT } from './../constants/theme.ts';

export const useThemeColorsHooks = () => {
    const isDarkMode = useColorScheme() === 'dark';
    return isDarkMode ? COLORS_DARK : COLORS_LIGHT;
};