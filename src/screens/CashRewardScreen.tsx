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
  EWasteEligibility: undefined;
  EWasteQuantity: undefined;
  RequestSuccess: {
    totalWeight: number;
  };
  CashReward: {
    totalWeight: number;
  };
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type RoutePropType = RouteProp<RootStackParamList, 'CashReward'>;

export const CashRewardScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RoutePropType>();
  const { totalWeight } = route.params;

  const rewardAmount = Math.floor((totalWeight / 20) * 1000);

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
          <Text style={styles.cardTitle}>Cash Reward</Text>
          <Text style={styles.rewardText}>
            Based on your e-waste weight of {totalWeight}kg, you are eligible for a reward of ₹{rewardAmount}
          </Text>
          <Text style={styles.rewardDetail}>
            Reward calculation: ({totalWeight}kg ÷ 20kg) × ₹1000 = ₹{rewardAmount}
          </Text>
        </View>

        <TouchableOpacity 
          style={styles.modifyButton}
          onPress={() => navigation.navigate('EWasteQuantity')}
        >
          <Text style={styles.modifyButtonText}>Add/Modify E-waste Items</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.raiseRequestButton}
          onPress={() => navigation.navigate('RequestSuccess', { totalWeight })}
        >
          <Text style={styles.raiseRequestButtonText}>Raise Request at Nearest Collection Center</Text>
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
  raiseRequestButton: {
    backgroundColor: '#27AE60',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  raiseRequestButtonText: {
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: 16,
    color: '#FFFFFF',
  },
}); 