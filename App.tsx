/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar, StyleSheet, useColorScheme} from 'react-native';
import {Provider} from "react-redux";
import {NavigationContainer} from "@react-navigation/native";
import {AppNavigation} from "./src/navigations/app.navigation.tsx";
import Toast from 'react-native-toast-message';
import { DryToastConfig } from './src/helpers/dry-toast-config.tsx';
import {store} from "./src/store";
//import { COLORS_DARK, COLORS_LIGHT } from './src/constants/theme.ts';
function App() {
    const isDarkMode = useColorScheme() === 'dark';
   // const COLORS = isDarkMode ? COLORS_DARK : COLORS_LIGHT;


    return (
      <Provider store={store}>
              <NavigationContainer>
                  <SafeAreaView style={styles.container}>
                      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
                      <AppNavigation />
                      <Toast config={DryToastConfig} />
                  </SafeAreaView>
              </NavigationContainer>
      </Provider>
  );
}



const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
