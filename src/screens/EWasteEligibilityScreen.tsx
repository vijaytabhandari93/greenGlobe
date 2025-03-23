import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Animated,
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
  const confettiRef = useRef<ConfettiCannon>(null);
  const rewardTextScale = useRef(new Animated.Value(1)).current;

  const rewardAmount = Math.floor((totalWeight / 20) * 1000);
  const isEligibleForCash = totalWeight >= 20;

  const [fontsLoaded] = useFonts({
    Montserrat_400Regular,
    Montserrat_500Medium,
    Montserrat_600SemiBold,
  });

  useEffect(() => {
    if (isEligibleForCash) {
      // Start confetti after a short delay
      setTimeout(() => {
        confettiRef.current?.start();
      }, 500);

      // Animate the reward text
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
                ₹{rewardAmount}
              </Animated.Text>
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
}); 