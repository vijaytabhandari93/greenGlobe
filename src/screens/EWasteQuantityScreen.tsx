import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Platform,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  useFonts,
  Montserrat_400Regular,
  Montserrat_500Medium,
  Montserrat_600SemiBold,
} from '@expo-google-fonts/montserrat';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

type RootStackParamList = {
  EWasteSource: undefined;
  Home: undefined;
  EWasteEligibility: {
    totalWeight: number;
  };
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

type EWasteItem = {
  name: string;
  weight: number;
  quantity: number;
};

const initialItems: EWasteItem[] = [
  { name: 'Fridge', weight: 50, quantity: 0 },
  { name: 'Mixer', weight: 5, quantity: 0 },
  { name: 'AC', weight: 25, quantity: 0 },
  { name: 'Washing Machine', weight: 45, quantity: 0 },
  { name: 'Laptop', weight: 2.5, quantity: 0 },
  { name: 'Television', weight: 15, quantity: 0 },
  { name: 'CPU', weight: 10, quantity: 0 },
  { name: 'Microwave', weight: 12, quantity: 0 },
  { name: 'Air Purifier', weight: 8, quantity: 0 },
];

export const EWasteQuantityScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const [items, setItems] = useState<EWasteItem[]>(initialItems);
  const [searchQuery, setSearchQuery] = useState('');
  const [fontsLoaded] = useFonts({
    Montserrat_400Regular,
    Montserrat_500Medium,
    Montserrat_600SemiBold,
  });

  const updateQuantity = useCallback((index: number, increment: boolean) => {
    setItems(currentItems => {
      const newItems = [...currentItems];
      if (increment) {
        newItems[index].quantity += 1;
      } else if (newItems[index].quantity > 0) {
        newItems[index].quantity -= 1;
      }
      return newItems;
    });
  }, []);

  const getTotalWeight = useCallback(() => {
    return items.reduce((total, item) => total + (item.weight * item.quantity), 0);
  }, [items]);

  const filteredItems = items.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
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

        <ScrollView 
          style={styles.scrollView}
          showsVerticalScrollIndicator={true}
          indicatorStyle="black"
          contentContainerStyle={styles.scrollViewContent}
        >
          {filteredItems.map((item, index) => (
            <View key={item.name} style={styles.itemContainer}>
              <View style={styles.itemInfo}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemWeight}>{item.weight} kg</Text>
              </View>
              <View style={styles.quantityControl}>
                <TouchableOpacity
                  style={[styles.quantityButton, item.quantity === 0 && styles.quantityButtonDisabled]}
                  onPress={() => updateQuantity(items.findIndex(i => i.name === item.name), false)}
                  disabled={item.quantity === 0}
                >
                  <Text style={[styles.quantityButtonText, item.quantity === 0 && styles.quantityButtonTextDisabled]}>-</Text>
                </TouchableOpacity>
                <Text style={styles.quantityText}>{item.quantity}</Text>
                <TouchableOpacity
                  style={styles.quantityButton}
                  onPress={() => updateQuantity(items.findIndex(i => i.name === item.name), true)}
                >
                  <Text style={styles.quantityButtonText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
          {filteredItems.length === 0 && (
            <View style={styles.noResultsContainer}>
              <Text style={styles.noResultsText}>No items found</Text>
            </View>
          )}
        </ScrollView>

        <View style={styles.footer}>
          <View style={styles.totalContainer}>
            <Text style={styles.totalLabel}>Total Approx Weight</Text>
            <Text style={styles.totalWeight}>{getTotalWeight()} kg</Text>
          </View>
          <TouchableOpacity 
            style={[
              styles.continueButton,
              { backgroundColor: getTotalWeight() > 0 ? '#27AE60' : '#CCCCCC' }
            ]}
            disabled={getTotalWeight() === 0}
            onPress={() => navigation.navigate('EWasteEligibility', { totalWeight: getTotalWeight() })}
          >
            <Text style={styles.continueButtonText}>Check Reward Now</Text>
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
  subtitle: {
    fontFamily: 'Montserrat_400Regular',
    fontSize: 14,
    color: '#666666',
    marginBottom: 24,
  },
  scrollView: {
    flex: 1.2,
    marginBottom: 6,
  },
  scrollViewContent: {
    paddingRight: 8,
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
}); 