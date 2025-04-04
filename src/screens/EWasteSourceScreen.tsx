import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  useFonts,
  Montserrat_400Regular,
  Montserrat_500Medium,
  Montserrat_600SemiBold,
} from '@expo-google-fonts/montserrat';
import { RadioButton } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

type RootStackParamList = {
  Home: undefined;
  EWasteSource: undefined;
  EWasteQuantity: {
    selectedSources: string[];
  };
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const sources = [
  { label: 'Personal/Home', value: 'personal' },
  { label: 'Office', value: 'office' },
  { label: 'Factory', value: 'factory' },
  { label: 'Commercial Body', value: 'commercial' },
  { label: 'Other', value: 'other' },
];

export const EWasteSourceScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const [selectedSources, setSelectedSources] = useState<string[]>([]);
  const [fontsLoaded] = useFonts({
    Montserrat_400Regular,
    Montserrat_500Medium,
    Montserrat_600SemiBold,
  });

  const toggleSource = (value: string) => {
    setSelectedSources(prev => {
      if (prev.includes(value)) {
        return prev.filter(item => item !== value);
      } else {
        return [...prev, value];
      }
    });
  };

  if (!fontsLoaded) {
    return null;
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Back Button */}
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        <Text style={styles.title}>What is the source of your e-waste?</Text>
        <Text style={styles.subtitle}>Please select all applicable sources of your e-waste.</Text>
        
        <View style={styles.radioGroup}>
          {sources.map((source) => (
            <TouchableOpacity
              key={source.value}
              style={[
                styles.radioButton,
                selectedSources.includes(source.value) && styles.radioButtonSelected
              ]}
              onPress={() => toggleSource(source.value)}
            >
              <RadioButton
                value={source.value}
                status={selectedSources.includes(source.value) ? 'checked' : 'unchecked'}
                onPress={() => toggleSource(source.value)}
                color="#27AE60"
                uncheckedColor="#27AE60"
              />
              <Text style={[
                styles.radioLabel,
                selectedSources.includes(source.value) && styles.radioLabelSelected
              ]}>{source.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity 
          style={[
            styles.submitButton,
            { backgroundColor: selectedSources.length > 0 ? '#27AE60' : '#CCCCCC' }
          ]}
          disabled={selectedSources.length === 0}
          onPress={() => navigation.navigate('EWasteQuantity', { selectedSources })}
        >
          <Text style={styles.submitButtonText}>Submit</Text>
        </TouchableOpacity>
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
  backButton: {
    marginBottom: 24,
    alignSelf: 'flex-start',
  },
  backText: {
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: 16,
    color: '#27AE60',
  },
  title: {
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: 24,
    color: '#000000',
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: 'Montserrat_400Regular',
    fontSize: 14,
    color: '#666666',
    marginBottom: 32,
  },
  radioGroup: {
    gap: 16,
  },
  radioButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  radioButtonSelected: {
    backgroundColor: '#E8F5E9',
    borderColor: '#27AE60',
  },
  radioLabel: {
    fontFamily: 'Montserrat_500Medium',
    fontSize: 16,
    color: '#000000',
    marginLeft: 8,
  },
  radioLabelSelected: {
    color: '#27AE60',
  },
  submitButton: {
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 'auto',
    marginBottom: 24,
  },
  submitButtonText: {
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: 16,
    color: '#FFFFFF',
  },
}); 