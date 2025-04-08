import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Dimensions,
  FlatList,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { Video, ResizeMode } from 'expo-av';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MaterialIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  useFonts,
  Montserrat_400Regular,
  Montserrat_500Medium,
  Montserrat_600SemiBold,
} from '@expo-google-fonts/montserrat';
import { getBanners } from '../services/banners';
import { getHomeContent } from '../services/home';
import { Banner, HomeContent } from '../types';

const { width, height } = Dimensions.get('window');
const BANNER_ASPECT_RATIO = 16 / 9; // Standard widescreen aspect ratio
const BANNER_HEIGHT = width / BANNER_ASPECT_RATIO;

type RootStackParamList = {
  Home: undefined;
  EWasteSource: undefined;
  EWasteQuantity: undefined;
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const HomeScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const videoRef = useRef<Video>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const flatListRef = useRef<FlatList>(null);
  const [banners, setBanners] = useState<Banner[]>([]);
  const [homeContent, setHomeContent] = useState<HomeContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentBannerIndex, setCurrentBannerIndex] = useState(0);

  const [fontsLoaded] = useFonts({
    Montserrat_400Regular,
    Montserrat_500Medium,
    Montserrat_600SemiBold,
  });

  useFocusEffect(
    React.useCallback(() => {
      return () => {
        // Pause video when screen loses focus
        if (videoRef.current) {
          videoRef.current.pauseAsync();
        }
      };
    }, [])
  );

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    try {
      setLoading(true);
      const [bannersResult, contentResult] = await Promise.all([
        getBanners(),
        getHomeContent()
      ]);
      
      if (bannersResult.success && bannersResult.data) {
        setBanners(bannersResult.data);
      }
      
      if (contentResult.success && contentResult.data) {
        setHomeContent(contentResult.data);
      } else {
        setError(contentResult.error || 'Failed to fetch content');
      }
    } catch (err) {
      setError('Failed to fetch content');
      console.error('Error fetching content:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleVideoPress = async () => {
    if (videoRef.current) {
      if (isPlaying) {
        await videoRef.current.pauseAsync();
      } else {
        await videoRef.current.playAsync();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleBannerPress = (banner: Banner) => {
    if (banner.link_url) {
      // Handle banner link navigation
      console.log('Navigate to:', banner.link_url);
    }
  };

  const renderBannerItem = ({ item }: { item: Banner }) => (
    <TouchableOpacity
      style={styles.bannerCard}
      onPress={() => handleBannerPress(item)}
    >
      <Image
        source={{ uri: item.image_url }}
        style={styles.bannerImage}
        resizeMode="cover"
      />
      {item.title && item.description && (
        <View style={styles.bannerContent}>
          <Text style={styles.bannerTitle}>{item.title}</Text>
          <Text style={styles.bannerDescription}>{item.description}</Text>
        </View>
      )}
    </TouchableOpacity>
  );

  const renderBannerPagination = () => {
    if (banners.length <= 1) return null;
    
    return (
      <View style={styles.paginationContainer}>
        {banners.map((_, index) => (
          <View
            key={index}
            style={[
              styles.paginationDot,
              index === currentBannerIndex && styles.paginationDotActive,
            ]}
          />
        ))}
      </View>
    );
  };

  if (!fontsLoaded) {
    return null;
  }

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <View style={styles.content}>
        {loading ? (
          <ActivityIndicator size="large" color="#27AE60" style={styles.loader} />
        ) : error ? (
          <Text style={styles.errorText}>{error}</Text>
        ) : homeContent ? (
          <>
            <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollViewContent}>
              {/* Banners Section */}
              <View style={styles.bannersOuterContainer}>
                <View style={styles.bannersContainer}>
                  {banners.length > 0 ? (
                    <>
                      <FlatList
                        ref={flatListRef}
                        data={banners}
                        renderItem={renderBannerItem}
                        keyExtractor={(item) => item.id}
                        horizontal
                        pagingEnabled
                        showsHorizontalScrollIndicator={false}
                        onMomentumScrollEnd={(event) => {
                          const newIndex = Math.round(
                            event.nativeEvent.contentOffset.x / width
                          );
                          setCurrentBannerIndex(newIndex);
                        }}
                      />
                      {renderBannerPagination()}
                    </>
                  ) : (
                    <Text style={styles.noBannersText}>No active banners</Text>
                  )}
                </View>
              </View>

              <View style={styles.textContainer}>
                <Text style={styles.title}>{homeContent.title}</Text>
                <Text style={styles.subtitle}>{homeContent.subtitle}</Text>
              </View>

              <TouchableOpacity
                style={styles.videoContainer}
                onPress={handleVideoPress}
              >
                <Video
                  ref={videoRef}
                  source={{ uri: homeContent.video_url }}
                  style={styles.video}
                  resizeMode={ResizeMode.COVER}
                  isLooping
                  isMuted
                  shouldPlay={isPlaying}
                  useNativeControls={false}
                />
                <View style={[styles.videoOverlay, !isPlaying && styles.visible]}>
                  <MaterialIcons
                    name={isPlaying ? 'pause' : 'play-arrow'}
                    size={50}
                    color="white"
                  />
                </View>
              </TouchableOpacity>
            </ScrollView>

            <View style={styles.bottomButtonContainer}>
              <TouchableOpacity
                style={styles.raiseRequestButton}
                onPress={() => navigation.navigate('EWasteSource')}
              >
                <Text style={styles.raiseRequestButtonText}>
                  {homeContent.cta_button_text}
                </Text>
              </TouchableOpacity>
            </View>
          </>
        ) : null}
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
  },
  bannersOuterContainer: {
    backgroundColor: '#FFFFFF',
    marginBottom: 16,
  },
  bannersContainer: {
    height: BANNER_HEIGHT,
  },
  bannerCard: {
    width: width,
    height: BANNER_HEIGHT,
    backgroundColor: '#F5F5F5',
  },
  bannerImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  bannerContent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  bannerTitle: {
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: 18,
    color: '#FFFFFF',
    marginBottom: 4,
  },
  bannerDescription: {
    fontFamily: 'Montserrat_400Regular',
    fontSize: 14,
    color: '#FFFFFF',
  },
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#CCCCCC',
    marginHorizontal: 4,
  },
  paginationDotActive: {
    backgroundColor: '#27AE60',
  },
  scrollView: {
    flex: 1,
  },
  scrollViewContent: {
    paddingBottom: 100,
  },
  textContainer: {
    padding: 24,
    paddingTop: 0,
  },
  title: {
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: 28,
    color: '#000000',
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: 'Montserrat_400Regular',
    fontSize: 16,
    color: '#666666',
    marginBottom: 24,
  },
  videoContainer: {
    width: '100%',
    height: 200,
    marginBottom: 24,
    paddingHorizontal: 20,
  },
  video: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
  },
  videoOverlay: {
    position: 'absolute',
    top: 0,
    left: 20,
    right: 20,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderRadius: 12,
  },
  visible: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  bottomButtonContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 24,
    paddingBottom: Platform.OS === 'ios' ? 64 : 24,
    backgroundColor: '#FFFFFF',
  },
  raiseRequestButton: {
    backgroundColor: '#27AE60',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  raiseRequestButtonText: {
    fontFamily: 'Montserrat_600SemiBold',
    fontSize: 16,
    color: '#FFFFFF',
  },
  noBannersText: {
    fontFamily: 'Montserrat_500Medium',
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
    marginVertical: 16,
  },
  loader: {
    marginTop: 40,
  },
  errorText: {
    fontFamily: 'Montserrat_500Medium',
    fontSize: 14,
    color: '#FF3B30',
    textAlign: 'center',
    marginTop: 40,
  },
}); 