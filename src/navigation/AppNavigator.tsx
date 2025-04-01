import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeScreen } from '../screens/HomeScreen';
import { LoginScreen } from '../screens/LoginScreen';
import { OTPVerificationScreen } from '../screens/OTPVerificationScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { EWasteQuantityScreen } from '../screens/EWasteQuantityScreen';
import { EWasteEligibilityScreen } from '../screens/EWasteEligibilityScreen';
import { RewardScreen } from '../screens/RewardScreen';

const Stack = createNativeStackNavigator();

export const AppNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="OTPVerification" component={OTPVerificationScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
      <Stack.Screen name="EWasteQuantity" component={EWasteQuantityScreen} />
      <Stack.Screen name="EWasteEligibility" component={EWasteEligibilityScreen} />
      <Stack.Screen name="Reward" component={RewardScreen} />
    </Stack.Navigator>
  );
}; 