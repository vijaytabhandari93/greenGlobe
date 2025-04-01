import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { MaterialIcons } from '@expo/vector-icons';
import { useFonts, Montserrat_400Regular, Montserrat_500Medium, Montserrat_600SemiBold } from '@expo-google-fonts/montserrat';

type RootStackParamList = {
  Home: undefined;
  Reward: {
    totalWeight: number;
    pricePerKg: number;
    totalPrice: number;
    isEligibleForCash: boolean;
    minimumWeight: number;
  };
};

type NavigationProp = {
  goBack: () => void;
  navigate: (screen: keyof RootStackParamList, params?: any) => void;
};

export const RewardScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute();
  const { totalWeight, pricePerKg, totalPrice, isEligibleForCash, minimumWeight } = route.params as RootStackParamList['Reward'];

  const [fontsLoaded] = useFonts({
    Montserrat_400Regular,
    Montserrat_500Medium,
    Montserrat_600SemiBold,
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <MaterialIcons name="arrow-back" size={24} color="#27AE60" />
        </TouchableOpacity>
        <Text style={styles.title}>Your Reward</Text>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.rewardCard}>
          <MaterialIcons name="emoji-events" size={48} color="#27AE60" />
          <Text style={styles.rewardTitle}>Thank You!</Text>
          <Text style={styles.rewardSubtitle}>
            Your contribution of {totalWeight} kg of e-waste is helping to save the environment.
          </Text>
        </View>

        <View style={styles.detailsCard}>
          <Text style={styles.detailsTitle}>Reward Details</Text>
          
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Total Weight:</Text>
            <Text style={styles.detailValue}>{totalWeight} kg</Text>
          </View>

          {isEligibleForCash ? (
            <>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Price per kg:</Text>
                <Text style={styles.detailValue}>₹{pricePerKg}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Cash Reward:</Text>
                <Text style={styles.detailValue}>₹{totalPrice}</Text>
              </View>
            </>
          ) : (
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Minimum Weight Required:</Text>
              <Text style={styles.detailValue}>{minimumWeight} kg</Text>
            </View>
          )}

          <View style={styles.certificateContainer}>
            <MaterialIcons name="card-giftcard" size={24} color="#27AE60" />
            <Text style={styles.certificateText}>
              You will receive a Certificate of Appreciation
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomButtonContainer}>
        <TouchableOpacity
          style={styles.doneButton}
          onPress={() => navigation.navigate('Home')}
        >
          <Text style={styles.doneButtonText}>Done</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  backButton: {
    marginRight: 16,
  },
  title: {
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: 20,
    color: '#27AE60',
  },
  content: {
    flex: 1,
  },
  rewardCard: {
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    padding: 24,
    margin: 16,
    alignItems: 'center',
  },
  rewardTitle: {
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: 24,
    color: '#27AE60',
    marginTop: 16,
    marginBottom: 8,
  },
  rewardSubtitle: {
    fontFamily: 'Montserrat_400Regular',
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  detailsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 24,
    margin: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  detailsTitle: {
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: 18,
    color: '#333',
    marginBottom: 16,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  detailLabel: {
    fontFamily: 'Montserrat_400Regular',
    fontSize: 16,
    color: '#666',
  },
  detailValue: {
    fontFamily: 'Montserrat_500Medium',
    fontSize: 16,
    color: '#333',
  },
  certificateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    padding: 16,
    marginTop: 24,
  },
  certificateText: {
    fontFamily: 'Montserrat_500Medium',
    fontSize: 16,
    color: '#27AE60',
    marginLeft: 12,
  },
  bottomButtonContainer: {
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E5E5',
  },
  doneButton: {
    backgroundColor: '#27AE60',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  doneButtonText: {
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: 16,
    color: '#FFFFFF',
  },
}); 