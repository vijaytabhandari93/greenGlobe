import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  Platform,
  Dimensions,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  useFonts,
  Montserrat_400Regular,
  Montserrat_500Medium,
  Montserrat_600SemiBold,
} from '@expo-google-fonts/montserrat';
import { sendOTP } from '../services/auth';

type RootStackParamList = {
  Login: undefined;
  OTP: { phoneNumber: string };
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Login'>;

const { height } = Dimensions.get('window');

export const LoginScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [loading, setLoading] = useState(false);

  const [fontsLoaded] = useFonts({
    Montserrat_400Regular,
    Montserrat_500Medium,
    Montserrat_600SemiBold,
  });

  const handleGetOTP = async () => {
    // Remove any non-digit characters from input
    const cleanNumber = phoneNumber.replace(/[^\d]/g, '');

    // For India, we expect 10 digits
    if (cleanNumber.length !== 10) {
      Alert.alert(
        'Invalid Number',
        'Please enter a valid 10-digit mobile number',
        [{ text: 'OK' }]
      );
      return;
    }

    setLoading(true);
    try {
      console.log('Sending OTP request for number:', cleanNumber);
      const result = await sendOTP(cleanNumber);
      setLoading(false);

      if (result.success) {
        navigation.navigate('OTP', { phoneNumber: cleanNumber });
      } else {
        Alert.alert(
          'Error',
          result.error || 'Failed to send OTP. Please check your phone number and try again.',
          [{ text: 'OK' }]
        );
      }
    } catch (error) {
      setLoading(false);
      Alert.alert(
        'Error',
        'Something went wrong. Please try again later.',
        [{ text: 'OK' }]
      );
      console.error('OTP Error:', error);
    }
  };

  if (!fontsLoaded) {
    return null;
  }

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <SafeAreaView style={styles.container}>
        <KeyboardAvoidingView 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardAvoidingView}
        >
          <View style={styles.card}>
            <View style={styles.topContent}>
              <Text style={styles.title}>Login with Mobile</Text>
              <Text style={styles.subtitle}>Enter Mobile Number</Text>
              
              <View style={styles.inputContainer}>
                <Text style={styles.prefix}>+91</Text>
                <TextInput
                  style={styles.input}
                  placeholder="XXXXXXXX"
                  placeholderTextColor="#999999"
                  keyboardType="number-pad"
                  value={phoneNumber}
                  onChangeText={setPhoneNumber}
                  maxLength={10}
                  autoFocus
                />
              </View>
              <TouchableOpacity 
                style={[styles.getOTPButton, phoneNumber.length !== 10 && styles.getOTPButtonDisabled]}
                onPress={handleGetOTP}
                disabled={phoneNumber.length !== 10 || loading}
              >
                {loading ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text style={styles.getOTPButtonText}>Get OTP</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 24,
    justifyContent: 'space-between',
  },
  topContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: 28,
    color: '#000000',
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: 'Montserrat_500Medium',
    fontSize: 16,
    color: '#666666',
    marginBottom: 32,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    paddingHorizontal: 16,
    marginBottom: 24,
    width: '100%',
  },
  prefix: {
    fontFamily: 'Montserrat_500Medium',
    fontSize: 16,
    color: '#666666',
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontFamily: 'Montserrat_500Medium',
    fontSize: 16,
    color: '#000000',
    paddingVertical: 16,
  },
  getOTPButton: {
    backgroundColor: '#27AE60',
    paddingVertical: 16,
    paddingHorizontal: 48,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
    marginTop: 'auto',
  },
  getOTPButtonDisabled: {
    opacity: 0.7,
  },
  getOTPButtonText: {
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: 16,
    color: '#FFFFFF',
  },
}); 