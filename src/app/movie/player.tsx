import { useLocalSearchParams, useRouter } from 'expo-router';
import * as ScreenOrientation from 'expo-screen-orientation';
import { useVideoPlayer, VideoView } from 'expo-video';
import { X } from 'lucide-react-native';
import { useEffect } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function VideoPlayer() {
  const router = useRouter();
  const { videoUrl, title, youtubeId } = useLocalSearchParams();

  // Force Landscape mode for the native player
  useEffect(() => {
    ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE);
    return () => {
      ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP);
    };
  }, []);

  // Initialize the native player
  const player = useVideoPlayer((videoUrl as string) || '', player => {
    player.loop = false;
    player.play(); // Auto-play when the screen opens
  });

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.closeButton} onPress={() => router.back()}>
        <X color="#fff" size={24} />
      </TouchableOpacity>

      <Text style={styles.title} numberOfLines={1}>{title}</Text>

      {videoUrl ? (
        <VideoView 
          style={styles.video} 
          player={player} 
          nativeControls={true}
          contentFit="contain"
        />
      ) : (
        <Text style={{ color: 'white', alignSelf: 'center' }}>No video URL provided.</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', justifyContent: 'center' },
  video: { width: '100%', height: '100%' },
  closeButton: { 
    position: 'absolute', 
    top: 20, 
    left: 20, 
    zIndex: 10, 
    backgroundColor: 'rgba(0,0,0,0.5)', 
    padding: 10, 
    borderRadius: 50 
  },
  title: { 
    position: 'absolute', 
    top: 30, 
    left: 70, 
    right: 20, 
    color: '#fff', 
    fontSize: 16, 
    fontWeight: 'bold', 
    zIndex: 10 
  }
});