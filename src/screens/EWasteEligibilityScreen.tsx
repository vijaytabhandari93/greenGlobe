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

const { height } = Dimensions.get('window');

type RootStackParamList = {
  EWasteQuantity: undefined;
  EWasteEligibility: {
    totalWeight: number;
    pricePerKg: number;
    totalPrice: number;
    isEligibleForCash: boolean;
    minimumWeight: number;
  };
  RequestSuccess: {
    totalWeight: number;
    pincode: string;
  };
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type RoutePropType = RouteProp<RootStackParamList, 'EWasteEligibility'>;

export const EWasteEligibilityScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RoutePropType>();
  const { totalWeight, pricePerKg, totalPrice, isEligibleForCash, minimumWeight } = route.params;
  const confettiRef = useRef<ConfettiCannon>(null);
  const rewardTextScale = useRef(new Animated.Value(1)).current;
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [pincode, setPincode] = useState('');
  const [pincodeError, setPincodeError] = useState('');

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

  const handleConfirmRequest = () => {
    if (validatePincode()) {
      setIsModalVisible(false);
      navigation.navigate('RequestSuccess', { totalWeight, pincode });
    }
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
          onPress={() => navigation.navigate('EWasteQuantity')}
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
            
            <View style={styles.inputContainer}>
              <TextInput
                style={[
                  styles.pincodeInput,
                  pincodeError ? styles.pincodeInputError : null
                ]}
                placeholder="Enter 6-digit pincode"
                value={pincode}
                onChangeText={(text) => {
                  setPincode(text.replace(/[^0-9]/g, '').slice(0, 6));
                  if (pincodeError) setPincodeError('');
                }}
                keyboardType="numeric"
                maxLength={6}
                placeholderTextColor="#999"
              />
              {pincodeError ? (
                <Text style={styles.errorText}>{pincodeError}</Text>
              ) : null}
            </View>

            <TouchableOpacity 
              style={styles.confirmButton}
              onPress={handleConfirmRequest}
            >
              <Text style={styles.confirmButtonText}>Confirm Request</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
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
    color: '#27AE60',
  },
  card: {
    backgroundColor: '#F0FFF4',
    borderRadius: 12,
    padding: 24,
    marginBottom: 24,
    alignItems: 'center',
  },
  cardTitle: {
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: 24,
    color: '#000000',
    marginBottom: 16,
  },
  weightText: {
    fontFamily: 'Montserrat_500Medium',
    fontSize: 16,
    color: '#27AE60',
    marginBottom: 16,
  },
  rewardText: {
    fontFamily: 'Montserrat_400Regular',
    fontSize: 16,
    color: '#666666',
    lineHeight: 24,
    textAlign: 'center',
    marginBottom: 8,
  },
  rewardAmount: {
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: 36,
    color: '#27AE60',
    marginVertical: 16,
    textAlign: 'center',
  },
  rewardDetail: {
    fontFamily: 'Montserrat_400Regular',
    fontSize: 14,
    color: '#666666',
    lineHeight: 20,
    marginTop: 8,
    textAlign: 'center',
  },
  certificateText: {
    fontFamily: 'Montserrat_400Regular',
    fontSize: 16,
    color: '#666666',
    lineHeight: 24,
    textAlign: 'center',
  },
  modifyButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#27AE60',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 16,
  },
  modifyButtonText: {
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: 16,
    color: '#27AE60',
  },
  continueButton: {
    backgroundColor: '#27AE60',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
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
    height: height * 0.5,
    alignItems: 'center',
  },
  modalHandle: {
    width: 40,
    height: 4,
    backgroundColor: '#E0E0E0',
    borderRadius: 2,
    marginBottom: 24,
  },
  modalTitle: {
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: 20,
    color: '#000000',
    marginBottom: 16,
    textAlign: 'center',
  },
  modalText: {
    fontFamily: 'Montserrat_400Regular',
    fontSize: 16,
    color: '#666666',
    lineHeight: 24,
    textAlign: 'center',
    marginBottom: 24,
  },
  inputContainer: {
    width: '100%',
    marginBottom: 24,
  },
  pincodeInput: {
    width: '100%',
    height: 50,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 16,
    fontFamily: 'Montserrat_400Regular',
    backgroundColor: '#F8F8F8',
  },
  pincodeInputError: {
    borderColor: '#FF4D4D',
  },
  errorText: {
    color: '#FF4D4D',
    fontSize: 12,
    fontFamily: 'Montserrat_400Regular',
    marginTop: 4,
    marginLeft: 4,
  },
  confirmButton: {
    backgroundColor: '#27AE60',
    padding: 16,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
  },
  confirmButtonText: {
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: 16,
    color: '#FFFFFF',
  },
}); 