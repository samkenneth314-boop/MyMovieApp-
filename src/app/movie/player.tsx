import { useLocalSearchParams, useRouter } from 'expo-router';
import { Maximize, X } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { WebView } from 'react-native-webview';

export default function VideoPlayer() {
  const router = useRouter();
  const { videoUrl, title } = useLocalSearchParams();
  const [showHint, setShowHint] = useState(true);

  // Hide the warning banner after 7 seconds
  useEffect(() => {
    const timer = setTimeout(() => setShowHint(false), 7000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      {videoUrl ? (
        Platform.OS === 'web' ? (
          <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}>
            <iframe
              src={videoUrl as string}
              style={{ width: '100%', height: '100%', border: 'none' }}
              allowFullScreen
              allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
              scrolling="no"
            />
          </View>
        ) : (
          <WebView
            source={{ uri: videoUrl as string }}
            style={styles.webview}
            javaScriptEnabled={true}
            domStorageEnabled={true}
            allowsInlineMediaPlayback={true}
            mediaPlaybackRequiresUserAction={false}
          />
        )
      ) : (
        <Text style={{ color: 'white', alignSelf: 'center' }}>No video URL provided.</Text>
      )}

      {/* Top Bar */}
      <View style={styles.overlay} pointerEvents="box-none">
        <TouchableOpacity style={styles.closeButton} onPress={() => router.back()}>
          <X color="#fff" size={24} />
        </TouchableOpacity>
        <Text style={styles.title} numberOfLines={1}>{title}</Text>
      </View>

      {/* 👇 Warning Banner to avoid redirect ads 👇 */}
      {showHint && (
        <View style={styles.hintContainer} pointerEvents="none">
          <View style={styles.hintBox}>
            <Maximize color="#fff" size={28} />
            <Text style={styles.hintText}>
              Tap the Fullscreen button in the video corner to prevent pop-up ads!
            </Text>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  webview: { flex: 1, backgroundColor: '#000' },
  overlay: {
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 10,
  },
  closeButton: { 
    position: 'absolute', top: 20, left: 20, 
    backgroundColor: 'rgba(0,0,0,0.5)', padding: 10, borderRadius: 50 
  },
  title: { 
    position: 'absolute', top: 30, left: 70, right: 20, 
    color: '#fff', fontSize: 16, fontWeight: 'bold' 
  },
  hintContainer: {
    position: 'absolute', top: 80, left: 20, right: 20, alignItems: 'center', zIndex: 20
  },
  hintBox: {
    backgroundColor: 'rgba(240, 0, 50, 0.95)',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 12,
    gap: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  hintText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: 'bold',
    flex: 1,
    lineHeight: 18
  }
});