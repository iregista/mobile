import React from 'react';
import {Image, StyleSheet, Text, TextInput, TouchableOpacity, View,} from 'react-native';
import {useNavigation} from "@react-navigation/core";

export function OtpScreen() {
    const navigation : any = useNavigation();

    return (
        <View style={styles.container}>
            <View style={styles.card}>



                {/* Logo */}
                <View style={styles.logoContainer}>
                    <Image
                        style={styles.logo}
                        source={require('@assets/images/logoiregista.png')}
                    />
                </View>

                {/* Title */}
                <Text style={styles.title}>Code de vérification</Text>
                <Text style={styles.subtitle}>
                    Vous avez réçu un code dans votre email et/ou par sms
                </Text>

                {/* Code */}
                <Text style={styles.label}>Code</Text>
                <TextInput
                    placeholder="Code"
                    style={styles.input}
                />


                {/* Options */}
                <View style={styles.options}>
                    <View style={styles.remember} />


                    <TouchableOpacity>
                        <Text style={styles.forgot}>Renvoyer le code</Text>
                    </TouchableOpacity>
                </View>


                {/* Register Button */}
                <TouchableOpacity onPress={() => navigation.navigate('password')} style={styles.loginButton}>
                    <Text style={styles.loginText}>Valider</Text>
                </TouchableOpacity>



                {/* Login Link */}
                <Text style={styles.signup}>
                    Vous avez déjà un compte ?{' '}
                    <Text style={styles.signupLink}>Se connecter</Text>
                </Text>

            </View>
        </View>
    );
}

const PRIMARY = '#fd5a27';
const SECONDARY = '#293b53';

const styles = StyleSheet.create({
    logo: {
        width: 110,
        marginLeft: 10,
        marginTop: -20,
        marginBottom: 10,
        height: 40,
        resizeMode: 'contain',
        justifyContent: 'center',
    },
    logoContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 20,
        marginBottom: 30,
    },
    container: {
        flex: 1,
        backgroundColor: '#FFF',
        justifyContent: 'center',
        padding: 16,
    },
    card: {
        backgroundColor: '#FFF',
        borderRadius: 0,
        padding: 24,
    },
    title: {
        fontSize: 24,
        fontWeight: '700',
        textAlign: 'center',
    },
    subtitle: {
        textAlign: 'center',
        color: '#777',
        marginBottom: 20,
    },
    tabs: {
        flexDirection: 'row',
        backgroundColor: '#F1F1F1',
        borderRadius: 15,
        marginBottom: 20,
    },
    tab: {
        flex: 1,
        paddingVertical: 10,
        alignItems: 'center',
        borderRadius: 15,
    },
    activeTab: {
        backgroundColor: PRIMARY,
    },
    tabText: {
        color: '#777',
        fontWeight: '400',
    },
    activeTabText: {
        color: '#ffffff',
        fontWeight: '500',
    },
    label: {
        fontSize: 12,

        color: '#777',
        marginBottom: 6,
    },
    input: {
        borderWidth: 1,
        borderColor: '#E5E5E5',
        borderRadius: 12,
        padding: 14,
        marginBottom: 16,
    },
    passwordContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E5E5E5',
        borderRadius: 12,
        paddingHorizontal: 14,
    },
    passwordInput: {
        flex: 1,
        paddingVertical: 14,
    },

    options: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginVertical: 16,
        marginTop:-5
    },
    remember: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    checkbox: {
        width: 16,
        height: 16,
        borderWidth: 1,
        borderColor: '#AAA',
        borderRadius: 4,
        marginRight: 6,
    },
    rememberText: {
        fontSize: 12,
        color: '#555',
    },
    forgot: {
        fontSize: 12,
        color: '#777',
    },
    loginButton: {
        backgroundColor: SECONDARY,
        paddingVertical: 14,
        borderRadius: 30,
        alignItems: 'center',
    },
    loginText: {
        fontWeight: '700',
        color:'white',
    },
    or: {
        textAlign: 'center',
        marginTop:40,
        marginVertical: 16,
        color: '#777',
    },
    socials: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    socialButton: {
        flex: 1,
        padding: 12,
        borderWidth: 1,
        borderColor: '#E5E5E5',
        borderRadius: 14,
        alignItems: 'center',
        marginHorizontal: 4,
    },
    signup: {
        textAlign: 'center',
        marginTop: 30,
        paddingHorizontal: 0,
        color: '#777',
    },
    signupLink: {
        color: '#000',
        fontWeight: '700',
    },
    facebookColor :{
        color: '#4267B2'
    },
    gmailColor :{
        color: '#DB4437'
    }
});
