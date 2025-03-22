import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  useFonts,
  Montserrat_400Regular,
  Montserrat_500Medium,
  Montserrat_600SemiBold,
} from '@expo-google-fonts/montserrat';

type Request = {
  id: string;
  date: string;
  weight: number;
  status: 'completed' | 'pending';
  location: string;
  reward: string;
};

const sampleRequests: Request[] = [
  {
    id: '#12345',
    date: '2024-01-15',
    weight: 5.5,
    status: 'completed',
    location: 'Collection Center, Downtown Ecolife',
    reward: 'Cash',
  },
  {
    id: '#12346',
    date: '2024-01-15',
    weight: 3.2,
    status: 'pending',
    location: 'Collection Center, North Greenworld',
    reward: 'Badge',
  },
  {
    id: '#12347',
    date: '2024-01-20',
    weight: 7.8,
    status: 'completed',
    location: 'Collection Center, East Recycle Zone',
    reward: 'Cash',
  },
];

export const RequestsScreen = () => {
  const [fontsLoaded] = useFonts({
    Montserrat_400Regular,
    Montserrat_500Medium,
    Montserrat_600SemiBold,
  });

  if (!fontsLoaded) {
    return null;
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Requests</Text>
        
        <ScrollView 
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
        >
          {sampleRequests.map((request) => (
            <TouchableOpacity 
              key={request.id}
              style={styles.requestCard}
              onPress={() => {/* Handle request press */}}
            >
              <View style={styles.requestHeader}>
                <Text style={styles.requestId}>Request {request.id}</Text>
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
                <Text style={styles.detailLabel}>Date: </Text>
                <Text style={styles.detailValue}>{formatDate(request.date)}</Text>
              </View>

              <View style={styles.requestDetails}>
                <Text style={styles.detailLabel}>Weight: </Text>
                <Text style={styles.detailValue}>{request.weight} kg</Text>
              </View>

              <View style={styles.requestDetails}>
                <Text style={styles.detailLabel}>Reward: </Text>
                <Text style={styles.detailValue}>{request.reward}</Text>
              </View>

              <View style={styles.locationContainer}>
                <Text style={styles.locationText}>{request.location}</Text>
              </View>
            </TouchableOpacity>
          ))}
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
  locationContainer: {
    marginTop: 8,
  },
  locationText: {
    fontFamily: 'Montserrat_400Regular',
    fontSize: 14,
    color: '#666666',
  },
}); 