declare module 'react-native-video' {
  import { ViewProps } from 'react-native';
  
  export interface VideoProperties extends ViewProps {
    source: { uri: string } | number;
    resizeMode?: 'stretch' | 'contain' | 'cover';
    repeat?: boolean;
    paused?: boolean;
    muted?: boolean;
    controls?: boolean;
    onError?: (error: any) => void;
    playInBackground?: boolean;
    playWhenInactive?: boolean;
  }

  export interface VideoRef {
    seek: (time: number) => void;
    presentFullscreenPlayer: () => void;
    dismissFullscreenPlayer: () => void;
    pause: () => void;
    resume: () => void;
  }

  const Video: React.ForwardRefExoticComponent<VideoProperties & React.RefAttributes<VideoRef>>;
  export default Video;
} 