import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { IntroductionScreen } from './src/screens/IntroductionScreen';
import { LoginScreen } from './src/screens/LoginScreen';
import { OTPScreen } from './src/screens/OTPScreen';
import { EWasteSourceScreen } from './src/screens/EWasteSourceScreen';
import { EWasteQuantityScreen } from './src/screens/EWasteQuantityScreen';
import { EWasteEligibilityScreen } from './src/screens/EWasteEligibilityScreen';
import { CashRewardScreen } from './src/screens/CashRewardScreen';
import { CertificateScreen } from './src/screens/CertificateScreen';
import { RequestSuccessScreen } from './src/screens/RequestSuccessScreen';
import { BottomTabNavigator } from './src/navigation/BottomTabNavigator';

type RootStackParamList = {
  MainTabs: undefined;
  Introduction: undefined;
  Login: undefined;
  OTP: undefined;
  EWasteSource: undefined;
  EWasteQuantity: undefined;
  EWasteEligibility: {
    totalWeight: number;
  };
  CashReward: {
    totalWeight: number;
  };
  Certificate: {
    totalWeight: number;
  };
  RequestSuccess: {
    totalWeight: number;
  };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      <Stack.Navigator
        initialRouteName="MainTabs"
        screenOptions={{
          headerShown: false,
          gestureEnabled: true,
          gestureDirection: 'horizontal',
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen name="MainTabs" component={BottomTabNavigator} />
        <Stack.Screen name="Introduction" component={IntroductionScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="OTP" component={OTPScreen} />
        <Stack.Screen name="EWasteSource" component={EWasteSourceScreen} />
        <Stack.Screen name="EWasteQuantity" component={EWasteQuantityScreen} />
        <Stack.Screen name="EWasteEligibility" component={EWasteEligibilityScreen} />
        <Stack.Screen name="CashReward" component={CashRewardScreen} />
        <Stack.Screen name="Certificate" component={CertificateScreen} />
        <Stack.Screen name="RequestSuccess" component={RequestSuccessScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
