import {StyleSheet} from "react-native";

export default StyleSheet.create(
    {
        tabMenu :{
            flex: 1, width: '100%',
        },
        labelMenu :{
            justifyContent: 'center',
            alignItems: 'center',
            padding: 8,
            marginTop: 16,
            height: 60,
            width: 80, // Largeur fixe pour un meilleur alignement
        },
        labelMenuItem :{
            fontSize: 10,
            marginTop: 4,
            letterSpacing: 0.5,
        }
    }
)