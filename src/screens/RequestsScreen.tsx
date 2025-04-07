import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  useFonts,
  Montserrat_400Regular,
  Montserrat_500Medium,
  Montserrat_600SemiBold,
} from '@expo-google-fonts/montserrat';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MaterialIcons } from '@expo/vector-icons';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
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
};

type NavigationProp = NativeStackNavigationProp<MainStackParamList>;

export const RequestsScreen = () => {
  const [requests, setRequests] = useState<Request[]>([]);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation<NavigationProp>();
  const { user, loading: authLoading, restoreSession } = useAuth();

  const [fontsLoaded] = useFonts({
    Montserrat_400Regular,
    Montserrat_500Medium,
    Montserrat_600SemiBold,
  });

  const fetchRequests = useCallback(async () => {
    try {
      if (!user?.id) {
        // Try to restore the session
        await restoreSession();
        if (!user?.id) {
          console.error('No user ID found after session restoration');
          return;
        }
      }

      setLoading(true);
      const { data, error } = await supabase
        .from('e_waste_requests')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setRequests(data || []);
    } catch (error) {
      console.error('Error fetching requests:', error);
    } finally {
      setLoading(false);
    }
  }, [user, restoreSession]);

  // Initial fetch when auth is ready
  useEffect(() => {
    if (!authLoading) {
      fetchRequests();
    }
  }, [authLoading, fetchRequests]);

  // Refresh data when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      fetchRequests();
    }, [fetchRequests])
  );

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
    // Get the last 6 characters of the ID
    return id.slice(-6);
  };

  const handleRequestPress = (request: Request) => {
    navigation.navigate('RequestDetails', { request });
  };

  if (!fontsLoaded) {
    return null;
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>My Requests</Text>
        
        {loading ? (
          <ActivityIndicator size="large" color="#27AE60" style={styles.loader} />
        ) : (
          <ScrollView 
            style={styles.scrollView}
            showsVerticalScrollIndicator={false}
          >
            {requests.map((request) => (
              <TouchableOpacity 
                key={request.id}
                style={styles.requestCard}
                onPress={() => handleRequestPress(request)}
              >
                <View style={styles.requestHeader}>
                  <Text style={styles.requestId}>Request #{formatRequestId(request.id)}</Text>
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

                <View style={styles.requestDetails}>
                  <Text style={styles.detailLabel}>Date & Time: </Text>
                  <Text style={styles.detailValue}>{formatDate(request.created_at)}</Text>
                </View>

                <View style={styles.requestDetails}>
                  <Text style={styles.detailLabel}>Weight: </Text>
                  <Text style={styles.detailValue}>{request.weight} kg</Text>
                </View>

                <View style={styles.requestDetails}>
                  <Text style={styles.detailLabel}>Reward: </Text>
                  <Text style={styles.detailValue}>
                    {request.cash_reward > 0 
                      ? `₹${request.cash_reward}` 
                      : 'Certificate'}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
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
  title: {
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: 28,
    color: '#000000',
    marginBottom: 24,
  },
  scrollView: {
    flex: 1,
  },
  requestCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  requestHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  requestId: {
    fontFamily: 'Montserrat_600SemiBold',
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
  requestDetails: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  detailLabel: {
    fontFamily: 'Montserrat_500Medium',
    fontSize: 14,
    color: '#666666',
  },
  detailValue: {
    fontFamily: 'Montserrat_500Medium',
    fontSize: 14,
    color: '#000000',
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
}); 