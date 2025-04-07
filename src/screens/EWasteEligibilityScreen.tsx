import React, { useRef, useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Animated,
  Modal,
  Dimensions,
  TextInput,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  useFonts,
  Montserrat_400Regular,
  Montserrat_500Medium,
  Montserrat_600SemiBold,
} from '@expo-google-fonts/montserrat';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';
import ConfettiCannon from 'react-native-confetti-cannon';
import { MaterialIcons } from '@expo/vector-icons';
import { createEWasteRequest, EWasteRequest } from '../services/ewaste';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

const { height } = Dimensions.get('window');

type RootStackParamList = {
  EWasteQuantity: {
    selectedSources: string[];
    items: Array<{
      id: string;
      quantity: number;
    }>;
  };
  EWasteEligibility: {
    totalWeight: number;
    pricePerKg: number;
    totalPrice: number;
    isEligibleForCash: boolean;
    minimumWeight: number;
    selectedSources: string[];
    items: Array<{
      id: string;
      name: string;
      quantity: number;
      weight_kg: number;
    }>;
  };
  RequestSuccess: {
    requestId: string;
    status: 'pending';
  };
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type RoutePropType = RouteProp<RootStackParamList, 'EWasteEligibility'>;

export const EWasteEligibilityScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RoutePropType>();
  const { totalWeight, pricePerKg, totalPrice, isEligibleForCash, minimumWeight, selectedSources, items } = route.params;
  const confettiRef = useRef<ConfettiCannon>(null);
  const rewardTextScale = useRef(new Animated.Value(1)).current;
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [pincode, setPincode] = useState('');
  const [pincodeError, setPincodeError] = useState('');
  const pincodeInputRef = useRef<TextInput>(null);
  const authContext = useAuth();

  const [fontsLoaded] = useFonts({
    Montserrat_400Regular,
    Montserrat_500Medium,
    Montserrat_600SemiBold,
  });

  useEffect(() => {
    if (isEligibleForCash) {
      setTimeout(() => {
        confettiRef.current?.start();
      }, 500);

      Animated.sequence([
        Animated.timing(rewardTextScale, {
          toValue: 1.2,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(rewardTextScale, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [isEligibleForCash]);

  const validatePincode = () => {
    if (!pincode) {
      setPincodeError('Please enter your pincode');
      return false;
    }
    if (!/^\d{6}$/.test(pincode)) {
      setPincodeError('Please enter a valid 6-digit pincode');
      return false;
    }
    setPincodeError('');
    return true;
  };

  const handleConfirmRequest = async () => {
    if (!pincode) {
      Alert.alert('Error', 'Please enter a pincode');
      return;
    }

    if (!authContext?.user?.id) {
      Alert.alert('Error', 'Please log in to continue');
      return;
    }

    try {
      const request: EWasteRequest = {
        userId: authContext.user.id,
        source: items.map(item => item.id),
        items: items.map(item => ({
          id: item.id,
          name: item.name,
          quantity: Number(item.quantity),
          weight_kg: item.weight_kg
        })),
        pincode: pincode,
        cashReward: isEligibleForCash ? totalPrice : 0,
        certificate: !isEligibleForCash,
        total_weight: totalWeight
      };

      console.log('Items before request:', items);
      console.log('Request being sent:', request);

      const response = await createEWasteRequest(request);
      console.log('Response from createEWasteRequest:', response);

      if (response.success && response.data) {
        console.log('Navigating to RequestSuccess with:', {
          requestId: response.data.requestId,
          status: response.data.status,
        });
        setIsModalVisible(false);
        navigation.navigate('RequestSuccess', {
          requestId: response.data.requestId,
          status: response.data.status,
        });
      } else {
        Alert.alert('Error', response.error || 'Failed to create request');
      }
    } catch (error) {
      console.error('Error creating request:', error);
      Alert.alert('Error', 'Failed to create request');
    }
  };

  const handlePincodeChange = (text: string) => {
    setPincode(text.replace(/[^0-9]/g, '').slice(0, 6));
    if (pincodeError) setPincodeError('');
  };

  const isPincodeValid = !pincodeError;

  const handleModifyItems = () => {
    navigation.navigate('EWasteQuantity', {
      selectedSources,
      items,
    });
  };

  if (!fontsLoaded) {
    return null;
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>
            {isEligibleForCash ? 'Cash Reward' : 'Certificate of Appreciation'}
          </Text>
          
          <Text style={styles.weightText}>
            Your estimated e-waste weight: {totalWeight} kg
          </Text>

          {isEligibleForCash ? (
            <>
              <Text style={styles.rewardText}>
                Based on your e-waste weight, you are eligible for a reward of
              </Text>
              <Animated.Text 
                style={[
                  styles.rewardAmount,
                  { transform: [{ scale: rewardTextScale }] }
                ]}
              >
                ₹{totalPrice}
              </Animated.Text>
              <Text style={styles.rewardDetail}>
                Reward calculation: ({totalWeight}kg × ₹{pricePerKg}) = ₹{totalPrice}
              </Text>
            </>
          ) : (
            <Text style={styles.certificateText}>
              Thank you for contributing to a greener planet! While your e-waste weight is less than {minimumWeight}kg, 
              you will receive a certificate of appreciation for your eco-friendly initiative.
            </Text>
          )}
        </View>

        <TouchableOpacity
          style={styles.modifyButton}
          onPress={handleModifyItems}
        >
          <Text style={styles.modifyButtonText}>Add/Modify E-waste Items</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.continueButton}
          onPress={() => setIsModalVisible(true)}
        >
          <Text style={styles.continueButtonText}>
            Raise Request at Nearest Collection Center
          </Text>
        </TouchableOpacity>

        {isEligibleForCash && (
          <ConfettiCannon
            ref={confettiRef}
            count={50}
            origin={{ x: -10, y: 0 }}
            autoStart={false}
            explosionSpeed={350}
            fallSpeed={3000}
            colors={['#27AE60', '#34D399', '#6EE7B7', '#A7F3D0', '#ECFDF5']}
          />
        )}
      </View>

      <Modal
        visible={isModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setIsModalVisible(false)}
      >
        <KeyboardAvoidingView 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.modalOverlay}
        >
          <TouchableOpacity
            style={styles.modalOverlay}
            activeOpacity={1}
            onPress={() => setIsModalVisible(false)}
          >
            <View style={styles.modalContent} onStartShouldSetResponder={() => true}>
              <View style={styles.modalHandle} />
              <Text style={styles.modalTitle}>Collection Center Details</Text>
              <Text style={styles.modalText}>
                Please enter your pincode so that the nearest collection center can contact you for pickup.
              </Text>

              <View style={styles.pincodeContainer}>
                <Text style={styles.pincodeLabel}>Enter your pincode</Text>
                <View style={styles.pincodeInputContainer}>
                  {[0, 1, 2, 3, 4, 5].map((index) => (
                    <View key={index} style={styles.pincodeDigitContainer}>
                      <Text style={styles.pincodeDigit}>
                        {pincode[index] || ''}
                      </Text>
                    </View>
                  ))}
                </View>
                <TextInput
                  ref={pincodeInputRef}
                  style={styles.hiddenInput}
                  value={pincode}
                  onChangeText={(text) => {
                    setPincode(text.replace(/[^0-9]/g, '').slice(0, 6));
                    if (pincodeError) setPincodeError('');
                  }}
                  keyboardType="number-pad"
                  maxLength={6}
                  autoFocus
                />
              </View>

              <View style={styles.buttonContainer}>
                <TouchableOpacity 
                  style={[styles.confirmButton, pincode.length !== 6 && styles.confirmButtonDisabled]}
                  onPress={handleConfirmRequest}
                  disabled={pincode.length !== 6}
                >
                  <Text style={styles.confirmButtonText}>Confirm Request</Text>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        </KeyboardAvoidingView>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    flex: 1,
    padding: 24,
  },
  backButton: {
    marginBottom: 24,
    alignSelf: 'flex-start',
  },
  backText: {
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: 16,
    color: '#000000',
  },
  card: {
    backgroundColor: '#F8F8F8',
    borderRadius: 12,
    padding: 24,
    marginBottom: 24,
  },
  cardTitle: {
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: 24,
    color: '#000000',
    marginBottom: 8,
  },
  weightText: {
    fontFamily: 'Montserrat_400Regular',
    fontSize: 16,
    color: '#666666',
    marginBottom: 24,
  },
  rewardText: {
    fontFamily: 'Montserrat_500Medium',
    fontSize: 16,
    color: '#666666',
    marginBottom: 8,
  },
  rewardAmount: {
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: 36,
    color: '#27AE60',
  },
  rewardDetail: {
    fontFamily: 'Montserrat_400Regular',
    fontSize: 14,
    color: '#666666',
  },
  certificateText: {
    fontFamily: 'Montserrat_400Regular',
    fontSize: 16,
    color: '#666666',
  },
  modifyButton: {
    backgroundColor: '#27AE60',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 16,
  },
  modifyButtonText: {
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: 16,
    color: '#FFFFFF',
  },
  continueButton: {
    backgroundColor: '#27AE60',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 16,
  },
  continueButtonText: {
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: 16,
    color: '#FFFFFF',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    minHeight: height * 0.5,
    alignItems: 'center',
  },
  modalHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#CCCCCC',
    marginBottom: 16,
  },
  modalTitle: {
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: 24,
    color: '#000000',
    marginBottom: 16,
  },
  modalText: {
    fontFamily: 'Montserrat_400Regular',
    fontSize: 16,
    color: '#666666',
    marginBottom: 24,
  },
  pincodeContainer: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 24,
  },
  pincodeLabel: {
    fontFamily: 'Montserrat_500Medium',
    fontSize: 16,
    color: '#666666',
    marginBottom: 12,
  },
  pincodeInputContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  pincodeDigitContainer: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 4,
  },
  pincodeDigit: {
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: 20,
    color: '#000000',
  },
  hiddenInput: {
    position: 'absolute',
    width: 0,
    height: 0,
    opacity: 0,
  },
  buttonContainer: {
    width: '100%',
    paddingHorizontal: 24,
    marginTop: 'auto',
    marginBottom: 24,
  },
  confirmButton: {
    backgroundColor: '#27AE60',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  confirmButtonDisabled: {
    backgroundColor: '#CCCCCC',
  },
  confirmButtonText: {
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: 16,
    color: '#FFFFFF',
  },
}); 