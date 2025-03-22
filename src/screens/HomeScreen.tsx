import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Dimensions,
  FlatList,
} from 'react-native';
import Video, { VideoRef } from 'react-native-video';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MaterialIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

const carouselImages = [
  require('../assets/Image1.png'),
  require('../assets/Image2.png'),
  require('../assets/Image3.png'),
];

type RootStackParamList = {
  Home: undefined;
  EWasteSource: undefined;
  Requests: undefined;
  User: undefined;
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export function HomeScreen() {
  const navigation = useNavigation<NavigationProp>();
  const videoRef = useRef<VideoRef>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentImageIndex, setCurrentImageIndex] = React.useState(0);
  const insets = useSafeAreaInsets();
  const flatListRef = useRef<FlatList>(null);

  useFocusEffect(
    React.useCallback(() => {
      return () => {
        // Pause video when screen loses focus
        if (videoRef.current) {
          videoRef.current.pause();
        }
      };
    }, [])
  );

  const handleVideoPress = async () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.resume();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleScroll = (event: any) => {
    const contentOffset = event.nativeEvent.contentOffset.x;
    const imageIndex = Math.round(contentOffset / width);
    setCurrentImageIndex(imageIndex);
  };

  const renderCarouselItem = ({ item }: { item: any }) => (
    <Image 
      source={item} 
      style={styles.carouselImage}
    />
  );

  const renderPaginationDots = () => {
    return (
      <View style={styles.paginationContainer}>
        {carouselImages.map((_, index) => (
          <View
            key={index}
            style={[
              styles.paginationDot,
              index === currentImageIndex && styles.paginationDotActive
            ]}
          />
        ))}
      </View>
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.carouselContainer}>
        <FlatList
          ref={flatListRef}
          data={carouselImages}
          renderItem={renderCarouselItem}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={handleScroll}
          scrollEventThrottle={16}
        />
        {renderPaginationDots()}
      </View>

      <View style={styles.textContainer}>
        <Text style={styles.title}>Join Our Green Initiative</Text>
        <Text style={styles.subtitle}>
          Together, let's make the world a better place for future generations
        </Text>
      </View>

      <View style={[styles.content, { paddingBottom: insets.bottom + 10 }]}>
        <TouchableOpacity 
          style={styles.videoContainer} 
          onPress={handleVideoPress}
        >
          <Video
            ref={videoRef}
            source={{ uri: 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4' }}
            style={styles.video}
            resizeMode="cover"
            playInBackground={false}
            playWhenInactive={false}
            paused={!isPlaying}
            repeat
            muted
          />
          <View style={[styles.videoOverlay, !isPlaying && styles.visible]}>
            <MaterialIcons 
              name={isPlaying ? "pause" : "play-arrow"} 
              size={50} 
              color="white" 
            />
          </View>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.requestButton}
          onPress={() => navigation.navigate('EWasteSource')}
        >
          <Text style={styles.requestButtonText}>Raise E-Waste Request</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  carouselContainer: {
    height: 300,
    position: 'relative',
  },
  carouselImage: {
    width: width,
    height: 300,
    resizeMode: 'cover',
  },
  paginationContainer: {
    position: 'absolute',
    bottom: 20,
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    marginHorizontal: 4,
  },
  paginationDotActive: {
    backgroundColor: '#FFFFFF',
    width: 24,
  },
  textContainer: {
    padding: 20,
    backgroundColor: '#FFFFFF',
  },
  title: {
    fontSize: 32,
    fontFamily: 'Montserrat_600SemiBold',
    color: '#000000',
    textAlign: 'left',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    fontFamily: 'Montserrat_400Regular',
    color: '#666666',
    textAlign: 'left',
    marginBottom: 30,
    lineHeight: 24,
  },
  content: {
    padding: 20,
    alignItems: 'center',
  },
  videoContainer: {
    width: '100%',
    height: 200,
    borderRadius: 15,
    overflow: 'hidden',
    marginBottom: 30,
  },
  video: {
    width: '100%',
    height: '100%',
  },
  requestButton: {
    width: '100%',
    height: 50,
    backgroundColor: '#27AE60',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  requestButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  videoOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    opacity: 0,
  },
  visible: {
    opacity: 1,
  },
}); 