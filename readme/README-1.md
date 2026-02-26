Scroll Keyboard
*******************
npm install react-native-keyboard-aware-scroll-view

`import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

<KeyboardAwareScrollView
contentContainerStyle={styles.scrollContent}
enableOnAndroid
keyboardShouldPersistTaps="handled"
>
    <View style={styles.card}>
        ...
    </View>
</KeyboardAwareScrollView>`

scrollContent: {
flexGrow: 1,
paddingBottom: 30,
},