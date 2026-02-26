import React from 'react';
import { Text, View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import DryRemixIcon from '../components/dry-remix-icon.tsx';
import {HomeScreen} from "../screens/tab-menu/home/home.screen.tsx";
import {ProfileScreen} from "../screens/tab-menu/profile/profile.screen.tsx";
import {FavoriteScreen} from "../screens/tab-menu/favorite/favorite.screen.tsx";
import {SearchScreen} from "../screens/tab-menu/search/search.screen.tsx";
import {TicketScreen} from "../screens/tab-menu/ticket/ticket.screen.tsx";
import appStyle from "../assets/styles/app.style.tsx";
import {COLORS_DARK} from "../constants";
import EventFilterScreen from "../screens/tab-menu/home/subscreens/search-filter-event.subscreen.tsx";
import {getFocusedRouteNameFromRoute} from "@react-navigation/core";


// Types
type RootStackParamList = {
    Home: undefined;
    EventFilter:undefined;
    Search: undefined;
    Favorite: undefined;
    Profile: undefined;
    Ticket: undefined;
    Media: undefined;

    HomeStack: undefined;
    SearchStack: undefined;
    FavoriteStack: undefined;
    TicketStack: undefined;
    ProfileStack: undefined;
};



const TabBarIcon = ({ isFocused, name }: { isFocused: boolean; name: string }) => {
    const iconColor = isFocused ? COLORS_DARK.primaryLight : COLORS_DARK.light;

    const getIconComponent = (routeName: string) => {
        switch (routeName) {
            case 'HomeStack':
                return (
                    <DryRemixIcon
                        color={iconColor}
                        name={isFocused ? "ri-home-smile-fill" : "ri-home-smile-line"}
                        size={20}
                    />
                );
            case 'SearchStack':
                return (
                    <DryRemixIcon
                        color={iconColor}
                        name={isFocused ? "ri-search-eye-fill" : "ri-search-eye-line"}
                        size={20}
                    />
                );
            case 'FavoriteStack':
                return (
                    <DryRemixIcon
                        color={iconColor}
                        name={isFocused ? "ri-user-heart-fill" : "ri-user-heart-line"}
                        size={20}
                    />
                );
            case 'TicketStack':
                return (
                    <DryRemixIcon
                        color={iconColor}
                        name={isFocused ? "ri-coupon-3-fill" : "ri-coupon-3-line"}
                        size={20}
                    />
                );
            case 'ProfileStack':
                return (
                    <DryRemixIcon
                        color={iconColor}
                        name={isFocused ? "ri-user-3-fill" : "ri-user-3-line"}
                        size={20}
                    />
                );
            default:
                return (
                    <DryRemixIcon
                        color={iconColor}
                        name={isFocused ? "ri-home-smile-fill" : "ri-home-smile-line"}
                        size={20}
                    />
                );
        }
    };


    const getLabel = (routeName: string) => {
        switch (routeName) {
            case 'HomeStack': return 'Accueil';
            case 'SearchStack': return 'Recherche';
            case 'FavoriteStack': return 'Favorie';
            case 'TicketStack': return 'Ticket';
            case 'ProfileStack': return 'Profil';
            default: return routeName.replace('Stack', '');
        }
    };

    return (
        <View style={appStyle.labelMenu}>
            {getIconComponent(name)}
            <Text
                style={[appStyle.labelMenuItem,
                    // eslint-disable-next-line react-native/no-inline-styles
                    {
                        color: isFocused ? COLORS_DARK.primaryLight : COLORS_DARK.light,
                        fontWeight: isFocused ? "600" : "300",
                    },
                ]}>{getLabel(name)}</Text>
        </View>
    );
};



const Stack = createStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<RootStackParamList>();

const ProfileStack = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Profile" component={ProfileScreen} />
            {/*<Stack.Screen name="Media" components={Media} />*/}
        </Stack.Navigator>
    );
};

const FavoriteStack = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Favorite" component={FavoriteScreen} />
        </Stack.Navigator>
    );
};

const HomeStack = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Home" component={HomeScreen} />
            <Stack.Screen name="EventFilter" component={EventFilterScreen}  options={{
                presentation: 'card',
                headerShown: false,
            }}
            />
        </Stack.Navigator>
    );
};

const SearchStack = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Search" component={SearchScreen} />
        </Stack.Navigator>
    );
};

const TicketStack = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Search" component={TicketScreen} />
        </Stack.Navigator>
    );
};


const renderTabBarIcon = (routeName: string) =>
    ({ focused }: { focused: boolean }) => (
        <TabBarIcon isFocused={focused} name={routeName} />
    );


const TabNavigation = () => {
    // @ts-ignore
    // @ts-ignore
    return (
        <View style={appStyle.tabMenu}>
            <Tab.Navigator
                screenOptions={({ route }) => ({
                    tabBarIcon: renderTabBarIcon(route.name),
                    headerShown: false,
                    tabBarShowLabel: false,
                    tabBarStyle: {
                        position: 'absolute',
                        marginBottom: 10,
                        paddingBottom: 0,
                        backgroundColor: COLORS_DARK.darkGray,
                        marginHorizontal: 8,
                        borderRadius: 25, // Légèrement plus arrondi
                        height: 75,
                        borderWidth: 1,
                        borderColor: COLORS_DARK.darkGray,
                    },
                    tabBarItemStyle: {
                        paddingVertical: 8,
                    },
                })}>
                <Tab.Screen name="HomeStack" component={HomeStack} options={({ route }) => ({
                    tabBarStyle: getTabBarStyle(route),
                })} />
                <Tab.Screen name="SearchStack" component={SearchStack} />
                <Tab.Screen name="FavoriteStack" component={FavoriteStack} />
                <Tab.Screen name="TicketStack" component={TicketStack} />
                <Tab.Screen name="ProfileStack" component={ProfileStack} />
            </Tab.Navigator>
        </View>
    );
};


const getTabBarStyle :any = (route: any) => {
    const routeName = getFocusedRouteNameFromRoute(route) ?? 'Home';

    if (routeName === 'EventFilter') {
        return { display: 'none' };
    }

    return {
        position: 'absolute',
        marginBottom: 10,
        backgroundColor: COLORS_DARK.darkGray,
        marginHorizontal: 8,
        borderRadius: 25,
        height: 75,
        borderWidth: 1,
        borderColor: COLORS_DARK.darkGray,
    };
};

export default TabNavigation;