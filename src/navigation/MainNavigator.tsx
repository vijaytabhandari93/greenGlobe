import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { BottomTabNavigator } from './BottomTabNavigator';
import { EWasteSourceScreen } from '../screens/EWasteSourceScreen';
import { EWasteQuantityScreen } from '../screens/EWasteQuantityScreen';
import { EWasteEligibilityScreen } from '../screens/EWasteEligibilityScreen';
import { RequestSuccessScreen } from '../screens/RequestSuccessScreen';

export type MainStackParamList = {
  MainTabs: undefined;
  EWasteSource: undefined;
  EWasteQuantity: undefined;
  EWasteEligibility: {
    totalWeight: number;
    pricePerKg: number;
    totalPrice: number;
    isEligibleForCash: boolean;
    minimumWeight: number;
  };
  RequestSuccess: {
    totalWeight: number;
    pincode?: string;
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
    </Stack.Navigator>
  );
} 