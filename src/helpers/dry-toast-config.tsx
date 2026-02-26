// ToastConfig.tsx
//import { BaseToast, ErrorToast } from 'react-native-toast-message';
import { StyleSheet, Text, View } from 'react-native';

export const DryToastConfig = {
  success: (props : any) => (
    <View style={toastStyles.successContainer}>
      <Text style={toastStyles.successText1}>{props.text1}</Text>
      <Text style={toastStyles.successText2}>{props.text2}</Text>
    </View>
  ),
  error: (props : any) => (
    <View style={toastStyles.errorContainer}>
      <Text style={toastStyles.errorText1}>{props.text1}</Text>
      <Text style={toastStyles.errorText2}>{props.text2}</Text>
    </View>
  ),
  info: (props :any) => (
    <View style={toastStyles.infoContainer}>
      <Text style={toastStyles.infoText1}>{props.text1}</Text>
      <Text style={toastStyles.infoText2}>{props.text2}</Text>
    </View>
  ),
    // success: (props: any) => (
    //     <BaseToast
    //         {...props}
    //         style={{ borderLeftColor: '#4BB543', backgroundColor: '#e6f7ec' }}
    //         contentContainerStyle={{ paddingHorizontal: 15 }}
    //         text1Style={{
    //             fontSize: 15,
    //             fontWeight: '600'
    //         }}
    //         text2Style={{
    //             fontSize: 14
    //         }}
    //     />
    // ),
    // error: (props: any) => (
    //     <ErrorToast
    //         {...props}
    //         style={{ borderLeftColor: '#FF3E3E', backgroundColor: '#fbeaea' }}
    //         text1Style={{
    //             fontSize: 15,
    //             fontWeight: '600'
    //         }}
    //         text2Style={{
    //             fontSize: 14,
    //             color : '#666666'
    //         }}
    //     />
    // ),
};


const toastStyles = StyleSheet.create({
  // ... vos styles existants ...

  // Styles pour les toasts agrandis
  toastContainer: {
    minHeight: 80,
    width: '90%',
    borderRadius: 12,
    padding: 20,
    marginHorizontal: 20,
  },
  successContainer: {
    minHeight: 80,
    width: '90%',
    borderRadius: 12,
    padding: 20,
    backgroundColor: '#4CAF50',
    borderLeftWidth: 6,
    borderLeftColor: '#388E3C',
  },
  errorContainer: {
    minHeight: 80,
    width: '90%',
    borderRadius: 12,
    padding: 20,
    backgroundColor: '#F44336',
    borderLeftWidth: 6,
    borderLeftColor: '#D32F2F',
  },
  infoContainer: {
    minHeight: 80,
    width: '90%',
    borderRadius: 12,
    padding: 20,
    backgroundColor: '#2196F3',
    borderLeftWidth: 6,
    borderLeftColor: '#1976D2',
  },
  successText1: {
    fontSize: 15,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  successText2: {
    fontSize: 13,
    color: 'white',
    opacity: 0.9,
  },
  errorText1: {
    fontSize: 15,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  errorText2: {
    fontSize: 13,
    color: 'white',
    opacity: 0.9,
  },
  infoText1: {
    fontSize: 15,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  infoText2: {
    fontSize: 13,
    color: 'white',
    opacity: 0.9,
  },
});