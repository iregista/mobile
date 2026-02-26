import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { LoginScreen } from '../screens/auth/screens/login/login.screen';
import { RegisterScreen } from '../screens/auth/screens/register/register.screen';
import { ForgotScreen } from '../screens/auth/screens/forgot/forgot.screen';
import { OtpScreen } from '../screens/auth/screens/otp/otp.screen';
import { PasswordScreen } from '../screens/auth/screens/password/password.screen';

const AuthStack = createNativeStackNavigator();

export function AuthNavigation() {
    return (
        <AuthStack.Navigator
            screenOptions={{ headerShown: false }}
            initialRouteName="login"
        >
            <AuthStack.Screen name="login" component={LoginScreen} />
            <AuthStack.Screen name="register" component={RegisterScreen} />
            <AuthStack.Screen name="forgot" component={ForgotScreen} />
            <AuthStack.Screen name="otp" component={OtpScreen} />
            <AuthStack.Screen name="password" component={PasswordScreen} />
        </AuthStack.Navigator>
    );
}
