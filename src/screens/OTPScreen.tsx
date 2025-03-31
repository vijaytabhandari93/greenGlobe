import React, { useState, useRef, useEffect } from 'react';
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
  Keyboard,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp, NativeStackScreenProps } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MaterialIcons } from '@expo/vector-icons';
import { Ionicons } from '@expo/vector-icons';
import {
  useFonts,
  Montserrat_400Regular,
  Montserrat_500Medium,
  Montserrat_600SemiBold,
} from '@expo-google-fonts/montserrat';
import { verifyOTP, sendOTP } from '../services/auth';

type RootStackParamList = {
  Login: undefined;
  OTP: { phoneNumber: string };
  MainTabs: undefined;
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'OTP'>;
type RouteProps = NativeStackScreenProps<RootStackParamList, 'OTP'>['route'];

const { height } = Dimensions.get('window');
const OTP_LENGTH = 6;

export const OTPScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();
  const { phoneNumber } = route.params;

  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [timer, setTimer] = useState(30);
  const inputRef = useRef<TextInput>(null);
  const [focusedIndex, setFocusedIndex] = useState(-1);

  const [fontsLoaded] = useFonts({
    Montserrat_400Regular,
    Montserrat_500Medium,
    Montserrat_600SemiBold,
  });

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [timer]);

  // Add effect to focus input on mount
  useEffect(() => {
    // Small delay to ensure the screen is fully rendered
    const timer = setTimeout(() => {
      inputRef.current?.focus();
      setFocusedIndex(0);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  const handleVerifyOTP = async () => {
    if (otp.length === OTP_LENGTH) {
      setLoading(true);
      const result = await verifyOTP(phoneNumber, otp);
      setLoading(false);

      if (result.success) {
        try {
          // Store the auth token from the session
          const token = result.data?.session?.access_token || 'dummy-token';
          await AsyncStorage.setItem('userToken', token);
          
          // Navigate back to Login screen which will trigger App.tsx to recheck auth
          navigation.navigate('Login');
        } catch (error) {
          console.error('Error storing auth token:', error);
          Alert.alert('Error', 'Failed to complete authentication. Please try again.');
        }
      } else {
        Alert.alert('Error', 'Invalid OTP. Please try again.');
      }
    }
  };

  const handleResendOTP = async () => {
    if (timer === 0) {
      setResendLoading(true);
      const result = await sendOTP(phoneNumber);
      setResendLoading(false);

      if (result.success) {
        setTimer(30);
        Alert.alert('Success', 'OTP sent successfully!');
      } else {
        Alert.alert('Error', 'Failed to send OTP. Please try again.');
      }
    }
  };

  const handleOTPBoxPress = () => {
    inputRef.current?.focus();
  };

  const renderOTPBoxes = () => {
    const boxes = [];
    for (let i = 0; i < OTP_LENGTH; i++) {
      boxes.push(
        <TouchableOpacity
          key={i}
          style={[
            styles.otpBox,
            focusedIndex === i && styles.otpBoxFocused,
            otp[i] ? styles.otpBoxFilled : null,
          ]}
          onPress={handleOTPBoxPress}
        >
          <Text style={styles.otpText}>{otp[i] || ''}</Text>
        </TouchableOpacity>
      );
    }
    return boxes;
  };

  const renderBackButton = () => {
    if (Platform.OS === 'ios') {
      return <Ionicons name="chevron-back" size={28} color="#333333" />;
    }
    return <MaterialIcons name="arrow-back" size={24} color="#333333" />;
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
            <TouchableOpacity 
              style={[
                styles.backButton,
                Platform.OS === 'ios' ? styles.backButtonIOS : styles.backButtonAndroid
              ]}
              onPress={() => navigation.goBack()}
            >
              {renderBackButton()}
            </TouchableOpacity>

            <View style={styles.content}>
              <View style={styles.topContent}>
                <Text style={styles.title}>Enter OTP</Text>
                <Text style={styles.subtitle}>
                  We've sent a verification code to {phoneNumber}
                </Text>

                <View style={styles.otpContainer}>
                  <TextInput
                    ref={inputRef}
                    style={styles.hiddenInput}
                    value={otp}
                    onChangeText={(text) => {
                      const cleaned = text.replace(/[^0-9]/g, '');
                      if (cleaned.length <= OTP_LENGTH) {
                        setOtp(cleaned);
                        setFocusedIndex(cleaned.length - 1);
                      }
                    }}
                    maxLength={OTP_LENGTH}
                    keyboardType="number-pad"
                    onFocus={() => setFocusedIndex(otp.length)}
                    onBlur={() => setFocusedIndex(-1)}
                  />
                  <View style={styles.otpBoxesContainer}>{renderOTPBoxes()}</View>
                </View>

                <TouchableOpacity
                  onPress={handleResendOTP}
                  disabled={timer > 0 || resendLoading}
                >
                  <Text style={[styles.resendText, timer > 0 && styles.resendTextDisabled]}>
                    {resendLoading
                      ? 'Sending...'
                      : timer > 0
                      ? `Resend OTP in ${timer}s`
                      : 'Resend OTP'}
                  </Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity
                style={[styles.button, otp.length !== OTP_LENGTH && styles.buttonDisabled]}
                onPress={handleVerifyOTP}
                disabled={otp.length !== OTP_LENGTH || loading}
              >
                {loading ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text style={styles.buttonText}>Verify</Text>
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
    paddingHorizontal: 24,
    paddingTop: Platform.OS === 'android' ? 24 : 0,
    paddingBottom: 24,
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
  },
  backButton: {
    position: 'absolute',
    zIndex: 1,
    padding: 8,
  },
  backButtonIOS: {
    top: 8,
    left: 16,
  },
  backButtonAndroid: {
    top: 24,
    left: 24,
  },
  topContent: {
    marginTop: height * 0.1,
  },
  title: {
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: 24,
    color: '#333333',
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: 'Montserrat_400Regular',
    fontSize: 16,
    color: '#666666',
    marginBottom: 32,
  },
  otpContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  hiddenInput: {
    position: 'absolute',
    opacity: 0,
  },
  otpBoxesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 16,
  },
  otpBox: {
    width: 45,
    height: 45,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#CCCCCC',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8F8F8',
  },
  otpBoxFocused: {
    borderColor: '#27AE60',
    backgroundColor: '#FFFFFF',
  },
  otpBoxFilled: {
    backgroundColor: '#FFFFFF',
  },
  otpText: {
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: 20,
    color: '#333333',
  },
  resendText: {
    fontFamily: 'Montserrat_500Medium',
    fontSize: 14,
    color: '#27AE60',
    textAlign: 'center',
  },
  resendTextDisabled: {
    color: '#999999',
  },
  bottomContent: {
    marginBottom: Platform.OS === 'ios' ? 0 : 24,
  },
  button: {
    backgroundColor: '#27AE60',
    height: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#CCCCCC',
  },
  buttonText: {
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: 16,
    color: '#FFFFFF',
  },
}); 