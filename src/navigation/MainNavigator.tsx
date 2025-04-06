import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { BottomTabNavigator } from './BottomTabNavigator';
import { EWasteSourceScreen } from '../screens/EWasteSourceScreen';
import { EWasteQuantityScreen } from '../screens/EWasteQuantityScreen';
import { EWasteEligibilityScreen } from '../screens/EWasteEligibilityScreen';
import { RequestSuccessScreen } from '../screens/RequestSuccessScreen';
import { RequestDetailsScreen } from '../screens/RequestDetailsScreen';

export type MainStackParamList = {
  MainTabs: undefined;
  EWasteSource: {
    editRequest?: any;
  };
  EWasteQuantity: {
    selectedSources: string[];
    items: Array<{
      id: string;
      quantity: number;
    }>;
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
      quantity: number;
    }>;
  };
  RequestSuccess: {
    requestId: string;
    status: string;
  };
  RequestDetails: {
    request: any;
  };
};

const Stack = createNativeStackNavigator<MainStackParamList>();

export function MainNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        gestureEnabled: true,
        gestureDirection: 'horizontal',
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="MainTabs" component={BottomTabNavigator} />
      <Stack.Screen name="EWasteSource" component={EWasteSourceScreen} />
      <Stack.Screen name="EWasteQuantity" component={EWasteQuantityScreen} />
      <Stack.Screen name="EWasteEligibility" component={EWasteEligibilityScreen} />
      <Stack.Screen name="RequestSuccess" component={RequestSuccessScreen} />
      <Stack.Screen name="RequestDetails" component={RequestDetailsScreen} />
    </Stack.Navigator>
  );
} 