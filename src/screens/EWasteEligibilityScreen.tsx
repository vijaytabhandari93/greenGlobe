import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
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
  CashReward: {
    totalWeight: number;
  };
  Certificate: {
    totalWeight: number;
  };
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type RoutePropType = RouteProp<RootStackParamList, 'EWasteEligibility'>;

export const EWasteEligibilityScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RoutePropType>();
  const { totalWeight } = route.params;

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
          <Text style={styles.weightText}>Your estimated e-waste weight is {totalWeight} kg</Text>
          
          <Text style={styles.eligibilityTitle}>Eligibility Criteria :
            
          </Text>
          <Text style={styles.eligibilityText}>
            {
             "For every 20 kg of e-waste, you will receive ₹1000. If your E-waste weight is less than 20kg, we will provide you a certificate of appreciation for your contribution!"}
          </Text> 
        </View>

        <TouchableOpacity 
          style={styles.modifyButton}
          onPress={() => navigation.navigate('EWasteQuantity')}
        >
          <Text style={styles.modifyButtonText}>Add/Modify E-waste items</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.continueButton}
          onPress={() => {
            if (totalWeight >= 20) {
              navigation.navigate('CashReward', { totalWeight });
            } else {
              navigation.navigate('Certificate', { totalWeight });
            }
          }}
        >
          <Text style={styles.continueButtonText}>Check your reward</Text>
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
    fontSize: 20,
    color: '#000000',
    marginBottom: 8,
  },
  weightText: {
    fontFamily: 'Montserrat_500Medium',
    fontSize: 16,
    color: '#27AE60',
    marginBottom: 24,
  },
  eligibilityTitle: {
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: 18,
    color: '#000000',
    marginBottom: 8,
  },
  eligibilityText: {
    fontFamily: 'Montserrat_400Regular',
    fontSize: 14,
    color: '#666666',
    lineHeight: 20,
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