import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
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
import { MaterialIcons } from '@expo/vector-icons';
import { supabase } from '../lib/supabase';
import { MainStackParamList } from '../navigation/MainNavigator';

type Request = {
  id: string;
  created_at: string;
  weight: number;
  total_weight: number;
  status: 'completed' | 'pending';
  cash_reward: number;
  certificate: boolean;
  items: Array<{
    id: string;
    name: string;
    quantity: number;
    weight_kg: number;
  }>;
  sources: string[];
  pincode: string;
  user_id: string;
  collection_center_id?: string;
};

type CollectionCenter = {
  id: string;
  name: string;
  address: string;
  phone: string;
  pincode: string;
};

type NavigationProp = NativeStackNavigationProp<MainStackParamList>;
type RoutePropType = RouteProp<MainStackParamList, 'RequestDetails'>;

export const RequestDetailsScreen = () => {
  const route = useRoute<RoutePropType>();
  const navigation = useNavigation<NavigationProp>();
  const { request } = route.params;
  const [isEditing, setIsEditing] = useState(false);
  const [collectionCenter, setCollectionCenter] = useState<CollectionCenter | null>(null);
  const [loading, setLoading] = useState(false);

  const [fontsLoaded] = useFonts({
    Montserrat_400Regular,
    Montserrat_500Medium,
    Montserrat_600SemiBold,
  });

  useEffect(() => {
    const fetchCollectionCenter = async () => {
      if (request.collection_center_id) {
        setLoading(true);
        try {
          const { data, error } = await supabase
            .from('collection_centers')
            .select('*')
            .eq('id', request.collection_center_id)
            .single();

          if (error) throw error;
          if (data) setCollectionCenter(data);
        } catch (error) {
          console.error('Error fetching collection center:', error);
        } finally {
          setLoading(false);
        }
      }
    };

    fetchCollectionCenter();
  }, [request.collection_center_id]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-IN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  };

  const formatRequestId = (id: string) => {
    return id.slice(-6);
  };

  const handleDelete = async () => {
    Alert.alert(
      'Delete Request',
      'Are you sure you want to delete this request?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              const { error } = await supabase
                .from('e_waste_requests')
                .delete()
                .match({ 
                  id: request.id,
                  user_id: request.user_id 
                });

              if (error) {
                console.error('Supabase delete error:', error);
                throw error;
              }
              
              navigation.goBack();
            } catch (error) {
              console.error('Error deleting request:', error);
              Alert.alert('Error', 'Failed to delete request. Please try again.');
            }
          },
        },
      ]
    );
  };

  if (!fontsLoaded) {
    return null;
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <MaterialIcons name="arrow-back" size={24} color="#000000" />
          </TouchableOpacity>
          <Text style={styles.title}>Request Details</Text>
          <View style={styles.headerActions}>
            {request.status === 'pending' && (
              <TouchableOpacity 
                style={styles.actionButton}
                onPress={handleDelete}
              >
                <MaterialIcons name="delete" size={24} color="#FF3B30" />
              </TouchableOpacity>
            )}
          </View>
        </View>

        <ScrollView style={styles.scrollView}>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Request Information</Text>
            <View style={styles.infoRow}>
              <Text style={styles.label}>Request ID:</Text>
              <Text style={styles.value}>#{formatRequestId(request.id)}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.label}>Date & Time:</Text>
              <Text style={styles.value}>{formatDate(request.created_at)}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.label}>Status:</Text>
              <View style={[
                styles.statusBadge,
                { backgroundColor: request.status === 'completed' ? '#E8F5E9' : '#FFF3E0' }
              ]}>
                <Text style={[
                  styles.statusText,
                  { color: request.status === 'completed' ? '#27AE60' : '#F2994A' }
                ]}>
                  {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Items</Text>
            {request.items.map((item: { id: string; name: string; quantity: number; weight_kg: number }, index: number) => (
              <View key={index} style={styles.itemContainer}>
                <View style={styles.itemHeader}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemQuantity}>
                    {item.quantity} {item.quantity === 1 ? 'unit' : 'units'}
                  </Text>
                </View>
                <View style={styles.itemDetails}>
                  <Text style={styles.itemWeight}>Approx. {item.weight_kg} kg per unit</Text>
                  <Text style={styles.itemTotalWeight}>Item Total: {(item.weight_kg * item.quantity).toFixed(2)} kg</Text>
                </View>
              </View>
            ))}
            <View style={styles.totalWeightContainer}>
              <Text style={styles.totalWeightLabel}>Total Weight:</Text>
              <Text style={styles.totalWeightValue}>{request.total_weight} kg</Text>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Reward</Text>
            <View style={styles.infoRow}>
              <Text style={styles.label}>Type:</Text>
              <Text style={styles.rewardValue}>
                {request.cash_reward > 0 
                  ? `Cash (₹${request.cash_reward})` 
                  : 'Certificate'}
              </Text>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Location</Text>
            <View style={styles.infoRow}>
              <Text style={styles.label}>Pincode:</Text>
              <Text style={styles.value}>{request.pincode}</Text>
            </View>
          </View>

          {request.status === 'completed' && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Collection Center</Text>
              {loading ? (
                <View style={styles.loadingContainer}>
                  <ActivityIndicator size="small" color="#27AE60" />
                  <Text style={styles.loadingText}>Loading collection center details...</Text>
                </View>
              ) : collectionCenter ? (
                <>
                  <View style={styles.infoRow}>
                    <Text style={styles.label}>Name:</Text>
                    <Text style={styles.value}>{collectionCenter.name}</Text>
                  </View>
                  <View style={styles.infoRow}>
                    <Text style={styles.label}>Address:</Text>
                    <Text style={styles.value}>{collectionCenter.address}</Text>
                  </View>
                  <View style={styles.infoRow}>
                    <Text style={styles.label}>Phone:</Text>
                    <Text style={styles.value}>{collectionCenter.phone}</Text>
                  </View>
                  <View style={styles.infoRow}>
                    <Text style={styles.label}>Pincode:</Text>
                    <Text style={styles.value}>{collectionCenter.pincode}</Text>
                  </View>
                </>
              ) : (
                <Text style={styles.noDataText}>No collection center assigned yet</Text>
              )}
            </View>
          )}
        </ScrollView>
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
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  backButton: {
    padding: 8,
  },
  title: {
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: 20,
    color: '#000000',
  },
  headerActions: {
    flexDirection: 'row',
  },
  actionButton: {
    padding: 8,
    marginLeft: 8,
  },
  scrollView: {
    flex: 1,
    padding: 16,
  },
  section: {
    marginBottom: 24,
    backgroundColor: '#F8F8F8',
    borderRadius: 12,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  sectionTitle: {
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: 18,
    color: '#000000',
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  label: {
    fontFamily: 'Montserrat_500Medium',
    fontSize: 16,
    color: '#666666',
  },
  value: {
    fontFamily: 'Montserrat_500Medium',
    fontSize: 16,
    color: '#000000',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  statusText: {
    fontFamily: 'Montserrat_500Medium',
    fontSize: 14,
  },
  itemContainer: {
    marginBottom: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 12,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemName: {
    fontFamily: 'Montserrat_500Medium',
    fontSize: 16,
    color: '#000000',
  },
  itemQuantity: {
    fontFamily: 'Montserrat_500Medium',
    fontSize: 16,
    color: '#666666',
  },
  itemDetails: {
    marginTop: 4,
  },
  itemWeight: {
    fontFamily: 'Montserrat_500Medium',
    fontSize: 10,
    color: '#666666',
  },
  itemTotalWeight: {
    fontFamily: 'Montserrat_500Medium',
    fontSize: 14,
    color: '#000000',
  },
  totalWeightContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 12,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  totalWeightLabel: {
    fontFamily: 'Montserrat_500Medium',
    fontSize: 16,
    color: '#666666',
  },
  totalWeightValue: {
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: 18,
    color: '#27AE60',
  },
  rewardValue: {
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: 16,
    color: '#27AE60',
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  loadingText: {
    fontFamily: 'Montserrat_400Regular',
    fontSize: 14,
    color: '#666666',
    marginLeft: 8,
  },
  noDataText: {
    fontFamily: 'Montserrat_400Regular',
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
    padding: 16,
  },
}); 