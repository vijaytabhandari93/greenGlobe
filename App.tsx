import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthNavigator } from './src/navigation/AuthNavigator';
import { MainNavigator } from './src/navigation/MainNavigator';
import { AuthProvider } from './src/contexts/AuthContext';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [key, setKey] = useState(0); // Add key to force remount

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const token = await AsyncStorage.getItem('userToken');
      const newAuthState = !!token;
      
      // If auth state is changing, increment key to force navigator remount
      if (isAuthenticated !== newAuthState) {
        setKey(prev => prev + 1);
      }
      
      setIsAuthenticated(newAuthState);
    } catch (error) {
      setIsAuthenticated(false);
      console.error('Error checking auth status:', error);
    }
  };

  const handleNavigationStateChange = () => {
    checkAuthStatus();
  };

  // Show loading screen while checking auth status
  if (isAuthenticated === null) {
    return null;
  }

  return (
    <AuthProvider>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <SafeAreaProvider>
          <NavigationContainer onStateChange={handleNavigationStateChange}>
            <StatusBar style="dark" />
            {isAuthenticated ? (
              <MainNavigator key={`main-${key}`} />
            ) : (
              <AuthNavigator key={`auth-${key}`} />
            )}
          </NavigationContainer>
        </SafeAreaProvider>
      </GestureHandlerRootView>
    </AuthProvider>
  );
}
