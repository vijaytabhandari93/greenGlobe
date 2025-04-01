import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Platform, Image } from 'react-native';

import { HomeScreen } from '../screens/HomeScreen';
import { RequestsScreen } from '../screens/RequestsScreen';
import { UserScreen } from '../screens/UserScreen';
import { SafeAreaView } from 'react-native-safe-area-context';

const Tab = createBottomTabNavigator();

export function BottomTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          height: Platform.OS === 'ios' ? 80 : 60,
          backgroundColor: '#FFFFFF',
          borderTopWidth: 1,
          borderTopColor: '#E5E5E5',
          elevation: 0,
          shadowOpacity: 0,
          position: 'absolute',
          bottom: 0,
          paddingVertical: Platform.OS === 'ios' ? 15 : 10,
          paddingHorizontal: 0,
        },
        tabBarShowLabel: true,
        tabBarActiveTintColor: '#27AE60',
        tabBarInactiveTintColor: '#666666',
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ focused, color }) => (
            <Image
              source={require('../assets/home.png')}
              style={{
                width: 24,
                height: 24,
                tintColor: color ,
                opacity: focused ? 1 : 0.5
              }}
              resizeMode="contain"
            />
          ),
        }}
      />
      <Tab.Screen
        name="Requests"
        component={RequestsScreen}
        options={{
          tabBarIcon: ({ focused, color }) => (
            <Image
              source={require('../assets/leaf.png')}
              style={{
                width: 24,
                height: 24,
                tintColor: color,
                opacity: focused ? 1 : 0.5
              }}
              resizeMode="contain"
            />
          ),
        }}
      />
      <Tab.Screen
        name="User"
        component={UserScreen}
        options={{
          tabBarIcon: ({ focused, color }) => (
            <Image
              source={require('../assets/user.png')}
              style={{
                width: 24,
                height: 24,
                tintColor: color,
                opacity: focused ? 1 : 0.5
              }}
              resizeMode="contain"
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
} 