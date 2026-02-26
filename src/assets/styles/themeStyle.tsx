import {StyleSheet} from "react-native";


export const ThemeStyle = (COLORS: any) =>
    StyleSheet.create({

        joinButton: {
            paddingVertical: 6,
            borderRadius: 8,
            alignItems: 'center',
        },
        joinButtonText: {
            color: COLORS.white,
            fontSize: 12,
            fontWeight: '600',
        },

        inputWrapper: {
            flexDirection: 'row',
            alignItems: 'center',
            borderWidth: 1,
            borderColor: '#ddd',
            borderRadius: 14,
            paddingHorizontal: 15,
            paddingVertical: 5,
            marginBottom: 20,
        },
        input: {
            flex: 1,
            marginLeft: 10,
            fontSize: 16,
            color: '#111',
        },
        radioOption: {
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 10,
        },
        radioCircle: {
            width: 20,
            height: 20,
            borderRadius: 10,
            borderWidth: 1,
            borderColor: '#333',
        },
        radioSelected: {
            backgroundColor: '#333',
        },

    });