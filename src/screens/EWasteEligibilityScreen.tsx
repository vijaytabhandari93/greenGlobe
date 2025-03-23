import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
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

type RootStackParamList = {
  EWasteQuantity: undefined;
  EWasteEligibility: {
    totalWeight: number;
  };
  RequestSuccess: {
    totalWeight: number;
  };
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type RoutePropType = RouteProp<RootStackParamList, 'EWasteEligibility'>;

export const EWasteEligibilityScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RoutePropType>();
  const { totalWeight } = route.params;

  const rewardAmount = Math.floor((totalWeight / 20) * 1000);
  const isEligibleForCash = totalWeight >= 20;

  const [fontsLoaded] = useFonts({
    Montserrat_400Regular,
    Montserrat_500Medium,
    Montserrat_600SemiBold,
  });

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
                Based on your e-waste weight, you are eligible for a reward of ₹{rewardAmount}
              </Text>
              <Text style={styles.rewardDetail}>
                Reward calculation: ({totalWeight}kg ÷ 20kg) × ₹1000 = ₹{rewardAmount}
              </Text>
            </>
          ) : (
            <Text style={styles.certificateText}>
              Thank you for contributing to a greener planet! While your e-waste weight is less than 20kg, 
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
          onPress={() => navigation.navigate('RequestSuccess', { totalWeight })}
        >
          <Text style={styles.continueButtonText}>
            Raise Request at Nearest Collection Center
          </Text>
        </TouchableOpacity>
      </View>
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
  },
  rewardDetail: {
    fontFamily: 'Montserrat_400Regular',
    fontSize: 14,
    color: '#666666',
    lineHeight: 20,
    marginTop: 8,
  },
  certificateText: {
    fontFamily: 'Montserrat_400Regular',
    fontSize: 16,
    color: '#666666',
    lineHeight: 24,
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
}); 