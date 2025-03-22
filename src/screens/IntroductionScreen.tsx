import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  SafeAreaView,
  Platform,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  useFonts,
  Montserrat_400Regular,
  Montserrat_500Medium,
  Montserrat_600SemiBold,
} from '@expo-google-fonts/montserrat';

type RootStackParamList = {
  Introduction: undefined;
  Login: undefined;
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Introduction'>;

const { height } = Dimensions.get('window');

export const IntroductionScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const [fontsLoaded] = useFonts({
    Montserrat_400Regular,
    Montserrat_500Medium,
    Montserrat_600SemiBold,
  });

  if (!fontsLoaded) {
    return null;
  }

  const handleGetStarted = () => {
    navigation.navigate('Login');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <View style={styles.topSection}>
          <View style={styles.imageContainer}>
            <ImageBackground
              source={require('../../assets/IntroImage.png')}
              style={styles.headerImage}
              imageStyle={styles.headerImageStyle}
              resizeMode="cover"
            />
          </View>
        </View>
        
        <View style={styles.middleSection}>
          <View style={styles.textContent}>
            <Text style={styles.title}>Welcome to{'\n'}GreenGlobe</Text>
            <Text style={styles.subtitle}>
              Recycle Smart, Save the Planet.
            </Text>
          </View>
        </View>

        <View style={styles.bottomSection}>
          <TouchableOpacity style={styles.button} onPress={handleGetStarted}>
            <Text style={styles.buttonText}>Get Started</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    margin: 16,
    borderRadius: 24,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  topSection: {
    height: height * 0.4,
    paddingTop: height * 0.02,
  },
  middleSection: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  bottomSection: {
    paddingHorizontal: 24,
    paddingBottom: height * 0.05,
  },
  imageContainer: {
    paddingHorizontal: 16,
  },
  headerImage: {
    height: '100%',
    width: '100%',
    borderRadius: 24,
    overflow: 'hidden',
  },
  headerImageStyle: {
    borderRadius: 24,
  },
  textContent: {
    alignItems: 'center',
  },
  title: {
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: 32,
    color: '#000000',
    textAlign: 'center',
    marginBottom: height * 0.02,
  },
  subtitle: {
    fontFamily: 'Montserrat_400Regular',
    fontSize: 20,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 28,
  },
  button: {
    backgroundColor: '#27AE60',
    paddingVertical: 18,
    borderRadius: 16,
    width: '100%',
  },
  buttonText: {
    fontFamily: 'Montserrat_500Medium',
    fontSize: 18,
    color: '#FFFFFF',
    textAlign: 'center',
  },
}); 