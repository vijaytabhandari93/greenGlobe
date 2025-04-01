import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeScreen } from '../screens/HomeScreen';
import { EWasteQuantityScreen } from '../screens/EWasteQuantityScreen';
import { EWasteEligibilityScreen } from '../screens/EWasteEligibilityScreen';
import { RequestSuccessScreen } from '../screens/RequestSuccessScreen';
import { OTPScreen } from '../screens/OTPScreen';
import { UserScreen } from '../screens/UserScreen';

const Stack = createNativeStackNavigator();

export const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="EWasteQuantity" component={EWasteQuantityScreen} />
        <Stack.Screen name="EWasteEligibility" component={EWasteEligibilityScreen} />
        <Stack.Screen name="RequestSuccess" component={RequestSuccessScreen} />
        <Stack.Screen name="OTPVerification" component={OTPScreen} />
        <Stack.Screen name="Profile" component={UserScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}; 