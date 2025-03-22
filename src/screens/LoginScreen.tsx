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
    <SafeAreaView style={styles.container}>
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
              maxLength={10}
              value={phoneNumber}
              onChangeText={setPhoneNumber}
            />
          </View>
        </View>

        <View style={styles.bottomContent}>
          <TouchableOpacity 
            style={[styles.button, phoneNumber.length !== 10 && styles.buttonDisabled]}
            onPress={handleGetOTP}
            disabled={phoneNumber.length !== 10 || loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.buttonText}>Get OTP</Text>
            )}
          </TouchableOpacity>

          <View style={styles.footer}>
            <TouchableOpacity>
              <Text style={styles.footerLink}>Privacy Policy</Text>
            </TouchableOpacity>
            <TouchableOpacity>
              <Text style={styles.footerLink}>Support</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    margin: 16,
    borderRadius: 24,
  },
  topContent: {
    padding: 24,
    paddingTop: 16,
  },
  bottomContent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 24,
    paddingBottom: Platform.OS === 'ios' ? 8 : 24,
    backgroundColor: '#FFFFFF',
  },
  title: {
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: 32,
    color: '#000000',
    marginBottom: height * 0.02,
  },
  subtitle: {
    fontFamily: 'Montserrat_400Regular',
    fontSize: 18,
    color: '#666666',
    marginBottom: height * 0.03,
    lineHeight: 24,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  prefix: {
    fontFamily: 'Montserrat_400Regular',
    fontSize: 16,
    color: '#000000',
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontFamily: 'Montserrat_400Regular',
    fontSize: 16,
    color: '#000000',
    padding: 0,
    backgroundColor: 'transparent',
  },
  button: {
    backgroundColor: '#27AE60',
    paddingVertical: 16,
    borderRadius: 16,
    width: '100%',
    marginBottom: 24,
  },
  buttonText: {
    fontFamily: 'Montserrat_500Medium',
    fontSize: 16,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 24,
  },
  footerLink: {
    fontFamily: 'Montserrat_400Regular',
    fontSize: 14,
    color: '#666666',
  },
  buttonDisabled: {
    backgroundColor: '#CCCCCC',
  },
}); 