import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet, Image,
} from 'react-native';
import globalStyle from "../../../../assets/styles/global.style.tsx";
import {DryRow} from "../../../../components/dry-row.tsx";
import DryRemixIcon from "../../../../components/dry-remix-icon.tsx";
import RememberMe from "../../components/remember-me.component.tsx";
import {useNavigation} from "@react-navigation/core";

export function LoginScreen() {
    const [activeTab, setActiveTab] = useState<'phone' | 'email'>('phone');
    const [passwordVisible, setPasswordVisible] = useState(false);
    const navigation : any = useNavigation();
    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <View style={styles.logoContainer}>
                    <Image
                        style={styles.logo}
                        source={require('@assets/images/logoiregista.png')}
                    />
                </View>

                {/* Title */}
                <Text style={styles.title}>Bon retour</Text>
                <Text style={styles.subtitle}>Connectez-vous pour accéder à votre compte</Text>

                {/* Tabs */}
                <View style={styles.tabs}>
                    <TouchableOpacity
                        style={[
                            styles.tab,
                            activeTab === 'phone' && styles.activeTab,
                        ]}
                        onPress={() => setActiveTab('phone')}
                    >
                        <Text
                            style={[
                                styles.tabText,
                                activeTab === 'phone' && styles.activeTabText,
                                globalStyle.fs13
                            ]}>
                            Téléphone
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[
                            styles.tab,
                            activeTab === 'email' && styles.activeTab,
                        ]}
                        onPress={() => setActiveTab('email')}
                    >
                        <Text
                            style={[
                                styles.tabText,
                                activeTab === 'email' && styles.activeTabText,

                            ]}
                        >
                            Email
                        </Text>
                    </TouchableOpacity>
                </View>

                {/* Input */}
                <Text style={styles.label}>
                    {activeTab === 'phone' ? 'Numéro de Téléphone' : 'Email'}
                </Text>
                <TextInput
                    placeholder={
                        activeTab === 'phone' ? '+243 000 000 000' : 'email@example.com'
                    }
                    keyboardType={activeTab === 'phone' ? 'phone-pad' : 'email-address'}
                    style={styles.input}
                />

                {/* Password */}
                <Text style={styles.label}>Mot de passe</Text>
                <View style={styles.passwordContainer}>
                    <TextInput
                        placeholder="********"
                        secureTextEntry={!passwordVisible}
                        style={styles.passwordInput}
                    />
                    <TouchableOpacity
                        onPress={() => setPasswordVisible(!passwordVisible)}
                    >
                        <View>
                            <DryRemixIcon size={20} name= {passwordVisible ? 'ri-eye-close-line' : 'ri-eye-line'} color={'#293b53'}  />

                        </View>
                    </TouchableOpacity>
                </View>

                {/* Options */}
                <View style={styles.options}>
                    <TouchableOpacity style={styles.remember}>
                        <RememberMe label="Se souvenir de moi" />
                    </TouchableOpacity>

                    <TouchableOpacity>
                        <Text style={styles.forgot}>Mot de passe oublié?</Text>
                    </TouchableOpacity>
                </View>

                {/* Login Button */}
                <TouchableOpacity  onPress={() => navigation.replace('main')} style={styles.loginButton}>
                    <Text style={styles.loginText}>Se connecter</Text>
                </TouchableOpacity>

                {/* Divider */}
                <Text style={styles.or}>Ou connectez-vous avec</Text>

                {/* Social */}
                <View style={styles.socials}>
                    <TouchableOpacity style={styles.socialButton}>
                        <DryRow gap={8}>
                            <DryRemixIcon size={18} name={"ri-google-fill"} color={'#DB4437'} />
                            <Text style={[globalStyle.fs15, ]}>Google</Text>
                        </DryRow>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.socialButton}>
                        <DryRow gap={8}>
                            <DryRemixIcon size={20} name={"ri-facebook-circle-fill"} color={'#4267B2'}  />
                            <Text style={[globalStyle.fs15, ]}>Facebook</Text>
                        </DryRow>
                    </TouchableOpacity>
                </View>

                {/* Signup */}
                <TouchableOpacity onPress={() => navigation.navigate('register')}>
                    <Text style={styles.signup}>
                        Vous n’avez pas encore de compte ? <Text style={styles.signupLink}>Créer un compte</Text>
                    </Text>
                </TouchableOpacity>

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
        marginTop: -20,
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
        paddingHorizontal: 20,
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
