import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Platform,
  ScrollView,
  TextInput,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';
import { MaterialIcons } from '@expo/vector-icons';
import {
  useFonts,
  Montserrat_400Regular,
  Montserrat_500Medium,
  Montserrat_600SemiBold,
} from '@expo-google-fonts/montserrat';
import { getEWasteOptions, getEWastePrice } from '../services/ewaste';
import { EWasteOption, EWasteQuantity } from '../types';

type RootStackParamList = {
  EWasteQuantity: {
    selectedSources: string[];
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
    }>;
  };
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'EWasteQuantity'>;
type RoutePropType = RouteProp<RootStackParamList, 'EWasteQuantity'>;

export const EWasteQuantityScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RoutePropType>();
  const { selectedSources } = route.params;
  const [options, setOptions] = useState<EWasteOption[]>([]);
  const [quantities, setQuantities] = useState<{ [key: string]: number }>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [totalWeight, setTotalWeight] = useState(0);
  const [price, setPrice] = useState<{ pricePerKg: number; totalPrice: number } | null>(null);
  const [loadingPrice, setLoadingPrice] = useState(false);

  const [fontsLoaded] = useFonts({
    Montserrat_400Regular,
    Montserrat_500Medium,
    Montserrat_600SemiBold,
  });

  useEffect(() => {
    fetchOptions();
  }, []);

  const fetchOptions = async () => {
    try {
      setLoading(true);
      const result = await getEWasteOptions();
      if (result.success && result.data) {
        setOptions(result.data);
        // Initialize quantities with 0 for each option
        const initialQuantities = result.data.reduce((acc, option) => {
          acc[option.id] = 0;
          return acc;
        }, {} as { [key: string]: number });
        setQuantities(initialQuantities);
      } else {
        setError(result.error || 'Failed to fetch options');
      }
    } catch (err) {
      setError('Failed to fetch options');
    } finally {
      setLoading(false);
    }
  };

  const handleQuantityChange = (optionId: string, change: number) => {
    setQuantities(prev => {
      const newQuantity = Math.max(0, (prev[optionId] || 0) + change);
      const newQuantities = { ...prev, [optionId]: newQuantity };
      
      // Calculate total weight
      const total = options.reduce((sum, option) => {
        return sum + (newQuantities[option.id] || 0) * option.weight_kg;
      }, 0);
      
      setTotalWeight(total);
      return newQuantities;
    });
  };

  const handleCheckReward = async () => {
    if (totalWeight === 0) {
      Alert.alert('No Items Added', 'Please add at least one e-waste item to check your reward.');
      return;
    }

    try {
      const result = await getEWastePrice(totalWeight);
      if (result.success && result.data) {
        // Convert quantities to items array
        const items = Object.entries(quantities)
          .filter(([_, quantity]) => quantity > 0)
          .map(([id, quantity]) => {
            const option = options.find(opt => opt.id === id);
            return { 
              id,
              name: option?.name || '',
              quantity: Number(quantity),
              weight_kg: option?.weight_kg || 0
            };
          });

        console.log('Items being passed:', items); // Debug log

        navigation.navigate('EWasteEligibility', {
          totalWeight,
          pricePerKg: result.data.pricePerKg,
          totalPrice: result.data.totalPrice,
          isEligibleForCash: result.data.isEligibleForCash,
          minimumWeight: result.data.minimumWeight,
          selectedSources,
          items,
        });
      } else {
        Alert.alert('Error', result.error || 'Failed to check reward. Please try again.');
      }
    } catch (error) {
      console.error('Error checking reward:', error);
      Alert.alert('Error', 'Failed to check reward. Please try again.');
    }
  };

  const filteredOptions = options.filter(option =>
    option.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (!fontsLoaded) {
    return null;
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Back Button */}
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Please specify the quantity for each item :</Text>

        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search items..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor="#666666"
          />
        </View>

        {loading ? (
          <ActivityIndicator size="large" color="#27AE60" style={styles.loader} />
        ) : error ? (
          <Text style={styles.errorText}>{error}</Text>
        ) : (
          <ScrollView 
            style={styles.scrollView}
            showsVerticalScrollIndicator={true}
            indicatorStyle="black"
            contentContainerStyle={styles.scrollViewContent}
          >
            {filteredOptions.map((option) => (
              <View key={option.id} style={styles.itemContainer}>
                <View style={styles.itemInfo}>
                  <Text style={styles.itemName}>{option.name}</Text>
                  <Text style={styles.itemWeight}>{option.weight_kg} kg</Text>
                  {option.description && (
                    <Text style={styles.itemDescription}>{option.description}</Text>
                  )}
                </View>
                <View style={styles.quantityControl}>
                  <TouchableOpacity
                    style={[
                      styles.quantityButton,
                      quantities[option.id] === 0 && styles.quantityButtonDisabled
                    ]}
                    onPress={() => handleQuantityChange(option.id, -1)}
                    disabled={quantities[option.id] === 0}
                  >
                    <Text style={[
                      styles.quantityButtonText,
                      quantities[option.id] === 0 && styles.quantityButtonTextDisabled
                    ]}>-</Text>
                  </TouchableOpacity>
                  <Text style={styles.quantityText}>
                    {quantities[option.id] || 0}
                  </Text>
                  <TouchableOpacity
                    style={styles.quantityButton}
                    onPress={() => handleQuantityChange(option.id, 1)}
                  >
                    <Text style={styles.quantityButtonText}>+</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
            {filteredOptions.length === 0 && (
              <View style={styles.noResultsContainer}>
                <Text style={styles.noResultsText}>No items found</Text>
              </View>
            )}
          </ScrollView>
        )}

        <View style={styles.footer}>
          <View style={styles.totalContainer}>
            <Text style={styles.totalLabel}>Total Approx Weight</Text>
            <Text style={styles.totalWeight}>{totalWeight} kg</Text>
          </View>
          <TouchableOpacity 
            style={[
              styles.continueButton,
              { backgroundColor: totalWeight > 0 ? '#27AE60' : '#CCCCCC' }
            ]}
            disabled={totalWeight === 0}
            onPress={handleCheckReward}
          >
            {loadingPrice ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.continueButtonText}>Check Reward Now</Text>
            )}
          </TouchableOpacity>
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
  title: {
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: 24,
    color: '#000000',
    marginBottom: 8,
  },
  scrollView: {
    flex: 1.2,
    marginBottom: 6,
  },
  scrollViewContent: {
    paddingRight: 8,
  },
  searchContainer: {
    marginBottom: 16,
    marginTop: 8,
  },
  searchInput: {
    height: 48,
    backgroundColor: '#F5F5F5',
    borderRadius: 24,
    paddingHorizontal: 20,
    fontSize: 16,
    fontFamily: 'Montserrat_400Regular',
    color: '#000000',
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontFamily: 'Montserrat_500Medium',
    fontSize: 16,
    color: '#000000',
    marginBottom: 4,
  },
  itemWeight: {
    fontFamily: 'Montserrat_400Regular',
    fontSize: 14,
    color: '#666666',
  },
  itemDescription: {
    fontFamily: 'Montserrat_400Regular',
    fontSize: 12,
    color: '#999999',
    marginTop: 2,
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    padding: 8,
  },
  quantityButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#27AE60',
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityButtonDisabled: {
    backgroundColor: '#CCCCCC',
  },
  quantityButtonText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: -2,
  },
  quantityButtonTextDisabled: {
    color: '#FFFFFF',
  },
  quantityText: {
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: 16,
    color: '#000000',
    marginHorizontal: 16,
    minWidth: 24,
    textAlign: 'center',
  },
  footer: {
    marginTop: 0,
    paddingTop: 24,
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  totalLabel: {
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: 16,
    color: '#000000',
  },
  totalWeight: {
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: 20,
    color: '#27AE60',
  },
  continueButton: {
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  continueButtonText: {
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: 16,
    color: '#FFFFFF',
  },
  noResultsContainer: {
    padding: 20,
    alignItems: 'center',
  },
  noResultsText: {
    fontFamily: 'Montserrat_400Regular',
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
  },
  loader: {
    marginTop: 40,
  },
  errorText: {
    fontFamily: 'Montserrat_500Medium',
    fontSize: 14,
    color: '#FF3B30',
    textAlign: 'center',
    marginTop: 40,
  },
}); 