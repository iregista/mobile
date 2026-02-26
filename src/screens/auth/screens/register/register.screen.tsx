import React, {useState} from 'react';
import {Image, StyleSheet, Text, TextInput, TouchableOpacity, View,} from 'react-native';
import globalStyle from "../../../../assets/styles/global.style.tsx";
import {DryRow} from "../../../../components/dry-row.tsx";
import DryRemixIcon from "../../../../components/dry-remix-icon.tsx";
import {useNavigation} from "@react-navigation/core";
import {KeyboardAwareScrollView} from "react-native-keyboard-aware-scroll-view";

export function RegisterScreen() {
    const [activeTab, setActiveTab] = useState<'organisation' | 'private'>('private');
    const navigation : any = useNavigation();


    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [firstName, setFirstName] = useState('');
    const [name, setName] = useState('');
    const [organisation, setOrganisation] = useState('');

    return (
        <View style={styles.container}>
            <KeyboardAwareScrollView
                contentContainerStyle={styles.scrollContent}
                enableOnAndroid
                keyboardShouldPersistTaps="handled"
            >
            <View style={styles.card}>
                <View style={styles.logoContainer}>
                    <Image
                        style={styles.logo}
                        source={require('@assets/images/logoiregista.png')}
                    />
                </View>

                {/* Title */}
                <Text style={styles.title}>Bienvenue</Text>
                <Text style={styles.subtitle}>
                    Créez votre compte avant de créer un événement
                </Text>
                {/* Tabs */}
                <View style={styles.tabs}>
                    <TouchableOpacity
                        style={[
                            styles.tab,
                            activeTab === 'private' && styles.activeTab,
                        ]}
                        onPress={() => setActiveTab('private')}
                    >
                        <Text
                            style={[
                                styles.tabText,
                                activeTab === 'private' && styles.activeTabText,
                                globalStyle.fs13
                            ]}>
                            Individuel
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[
                            styles.tab,
                            activeTab === 'organisation' && styles.activeTab,
                        ]}
                        onPress={() => setActiveTab('organisation')}
                    >
                        <Text
                            style={[
                                styles.tabText,
                                activeTab === 'organisation' && styles.activeTabText,

                            ]}
                        >
                             Organisation
                        </Text>
                    </TouchableOpacity>
                </View>

                {activeTab === 'organisation' ? (
                    <>
                        <Text style={styles.label}>
                            Nom de l’organisation
                        </Text>
                        <TextInput
                            placeholder="Nom de l’organisation"
                            style={styles.input}
                            value={organisation}
                            onChangeText={setOrganisation}
                        />
                    </>
                ) : (
                    <>
                        <DryRow gap={10}>
                            <View style={styles.half}>
                                <Text style={styles.label}>Prénom</Text>
                                <TextInput
                                    placeholder="Votre prénom"
                                    style={styles.input}
                                    value={firstName}
                                    onChangeText={setFirstName}
                                />
                            </View>

                            <View style={styles.half}>
                                <Text style={styles.label}>Nom</Text>
                                <TextInput
                                    placeholder="Votre nom"
                                    style={styles.input}
                                    value={name}
                                    onChangeText={setName}
                                />
                            </View>
                        </DryRow>
                    </>
                )}



                {/* Phone */}
                <Text style={styles.label}>Numéro de Téléphone</Text>
                <TextInput
                    placeholder={'+242 000 000 000'}
                    keyboardType={'phone-pad'}
                    style={styles.input}
                    value={phone}
                    onChangeText={setPhone}
                />


                {/* Email */}
                <Text style={styles.label}>Email</Text>
                <TextInput
                    placeholder={'email@example.com'}
                    keyboardType={'email-address'}
                    style={styles.input}
                    value={email}
                    onChangeText={setEmail}
                />


                {/* Login Button */}
                <TouchableOpacity onPress={() => navigation.navigate('otp')} style={[styles.loginButton, globalStyle.mt15]}>
                    <Text style={styles.loginText}>Créer un compte</Text>
                </TouchableOpacity>

                {/* Divider */}
                <View style={styles.dividerContainer}>
                    <View style={styles.line} />
                    <Text style={styles.orText}>Ou enregistrez-vous avec</Text>
                    <View style={styles.line} />
                </View>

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
                <TouchableOpacity style={globalStyle.mb20} onPress={() => navigation.navigate('login')}>
                    <Text style={styles.signup}>
                        Vous avez déjà un compte ? <Text style={styles.signupLink}>Se connecter</Text>
                    </Text>
                </TouchableOpacity>

            </View>

            </KeyboardAwareScrollView>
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
    scrollContent: {
        flexGrow: 1,
        paddingBottom: 30,
    },
    logoContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 30,
        marginBottom: 20,
    },
    container: {
        flex: 1,
        backgroundColor: '#FFF',
        justifyContent: 'center',
        paddingHorizontal: 5,
    },
    card: {
        backgroundColor: '#FFF',
        borderRadius: 0,
        padding: 24,
    },
    dividerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 30,
    },

    line: {
        flex: 1,
        height: 1,
        backgroundColor: '#E5E5E5',
    },

    orText: {
        marginHorizontal: 12,
        color: '#777',
        fontSize: 13,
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
        width:'100%',
    },
    half: {
        flex: 1,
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
        marginTop:30,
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
