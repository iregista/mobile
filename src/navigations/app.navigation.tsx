import {createNativeStackNavigator} from '@react-navigation/native-stack';
import TabNavigation from './tab.navigation.tsx';
import {AuthNavigation} from "./auth.navigation.tsx";
import EventDetailScreen from "../screens/alone/event-detail/event-detail.screen.tsx";
import EventRegisterScreen from "../screens/alone/event-register/event-register.screen.tsx";
import EventPaymentScreen from "../screens/alone/event-payment/event-payment..screen.tsx";

const Stack = createNativeStackNavigator();

export function AppNavigation(){

    return(
        <Stack.Navigator
            screenOptions={{ headerShown: false }}
            initialRouteName='auth'>
            <Stack.Screen name="main" component={TabNavigation} />
            <Stack.Screen name="auth" component={AuthNavigation} />
            <Stack.Screen name="eventDetail" component={EventDetailScreen} />
            <Stack.Screen name="eventRegister" component={EventRegisterScreen} />
            <Stack.Screen name="eventPayment" component={EventPaymentScreen} />

        </Stack.Navigator>
    );
}