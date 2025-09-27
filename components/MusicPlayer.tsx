import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  interpolate,
  runOnJS,
  withSequence,
  withRepeat,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { useTheme } from './ThemeProvider';

interface MusicPlayerProps {
  isVisible: boolean;
  currentTrack?: {
    title: string;
    artist: string;
  };
}

const { width: screenWidth } = Dimensions.get('window');

export function MusicPlayer({ isVisible, currentTrack }: MusicPlayerProps) {
  const { currentTheme } = useTheme();
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.7);

  // Animation values
  const slideUp = useSharedValue(100);
  const scale = useSharedValue(0.9);
  const playButtonScale = useSharedValue(1);
  const volumeButtonScale = useSharedValue(1);
  const progressWidth = useSharedValue(0);
  const pulseAnimation = useSharedValue(1);

  useEffect(() => {
    if (isVisible) {
      slideUp.value = withSpring(0, { damping: 20, stiffness: 300 });
      scale.value = withSpring(1, { damping: 15, stiffness: 200 });
    } else {
      slideUp.value = withTiming(100, { duration: 300 });
      scale.value = withTiming(0.9, { duration: 300 });
    }
  }, [isVisible]);

  // Pulse animation for play button when playing
  useEffect(() => {
    if (isPlaying) {
      pulseAnimation.value = withRepeat(
        withSequence(
          withTiming(1.1, { duration: 1000 }),
          withTiming(1, { duration: 1000 })
        ),
        -1,
        false
      );
    } else {
      pulseAnimation.value = withTiming(1, { duration: 300 });
    }
  }, [isPlaying]);

  if (!isVisible || !currentTheme) return null;

  const handleHapticFeedback = () => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  const togglePlayback = () => {
    handleHapticFeedback();
    setIsPlaying(!isPlaying);
    
    // Button press animation
    playButtonScale.value = withSequence(
      withTiming(0.9, { duration: 100 }),
      withSpring(1, { damping: 10, stiffness: 300 })
    );
  };

  const toggleVolume = () => {
    handleHapticFeedback();
    setVolume(volume > 0 ? 0 : 0.7);
    
    // Button press animation
    volumeButtonScale.value = withSequence(
      withTiming(0.9, { duration: 100 }),
      withSpring(1, { damping: 10, stiffness: 300 })
    );
  };

  const track = currentTrack || {
    title: "Angelic Choir",
    artist: "Sacred Music Collection"
  };

  // Animated styles
  const containerAnimatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: slideUp.value },
      { scale: scale.value }
    ],
  }));

  const playButtonAnimatedStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: playButtonScale.value * pulseAnimation.value }
    ],
  }));

  const volumeButtonAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: volumeButtonScale.value }],
  }));

  const progressAnimatedStyle = useAnimatedStyle(() => ({
    width: `${progressWidth.value * 100}%`,
  }));

  // Gesture handlers
  const panGesture = Gesture.Pan()
    .onUpdate((event) => {
      // Allow swiping down to minimize (future feature)
    })
    .onEnd((event) => {
      // Handle swipe gestures
    });

  return (
    <GestureDetector gesture={panGesture}>
      <Animated.View style={[styles.container, containerAnimatedStyle]}>
        <BlurView intensity={80} style={styles.blurContainer}>
          <LinearGradient
            colors={[
              currentTheme.colors.primary + '40',
              currentTheme.colors.primary + '20',
              currentTheme.colors.primary + '10'
            ]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.gradientBackground}
          >
            <View style={styles.content}>
              {/* Album Art Placeholder with Animation */}
              <Animated.View style={[styles.albumArtContainer, { opacity: isPlaying ? 1 : 0.7 }]}>
                <LinearGradient
                  colors={[currentTheme.colors.accent, currentTheme.colors.primary]}
                  style={styles.albumArt}
                >
                  <Ionicons name="musical-notes" size={24} color="white" />
                </LinearGradient>
                {isPlaying && (
                  <Animated.View style={[styles.playingIndicator, { opacity: pulseAnimation }]} />
                )}
              </Animated.View>

              {/* Track Info */}
              <View style={styles.trackInfo}>
                <Text style={[styles.trackTitle, { color: currentTheme.colors.text }]} numberOfLines={1}>
                  {track.title}
                </Text>
                <Text style={[styles.trackArtist, { color: currentTheme.colors.text }]} numberOfLines={1}>
                  {track.artist}
                </Text>
                
                {/* Progress Bar */}
                <View style={[styles.progressContainer, { backgroundColor: currentTheme.colors.text + '20' }]}>
                  <Animated.View 
                    style={[
                      styles.progressBar, 
                      { backgroundColor: currentTheme.colors.accent },
                      progressAnimatedStyle
                    ]} 
                  />
                </View>
              </View>

              {/* Controls */}
              <View style={styles.controls}>
                <Animated.View style={playButtonAnimatedStyle}>
                  <TouchableOpacity
                    style={[
                      styles.controlButton, 
                      styles.playButton,
                      { 
                        backgroundColor: currentTheme.colors.accent,
                        shadowColor: currentTheme.colors.accent,
                      }
                    ]}
                    onPress={togglePlayback}
                    activeOpacity={0.8}
                  >
                    <Ionicons
                      name={isPlaying ? "pause" : "play"}
                      size={22}
                      color="white"
                    />
                  </TouchableOpacity>
                </Animated.View>

                <Animated.View style={volumeButtonAnimatedStyle}>
                  <TouchableOpacity
                    style={[
                      styles.controlButton, 
                      styles.volumeButton,
                      { backgroundColor: currentTheme.colors.accent + '30' }
                    ]}
                    onPress={toggleVolume}
                    activeOpacity={0.8}
                  >
                    <Ionicons
                      name={volume > 0 ? "volume-medium" : "volume-mute"}
                      size={18}
                      color={currentTheme.colors.accent}
                    />
                  </TouchableOpacity>
                </Animated.View>
              </View>
            </View>
          </LinearGradient>
        </BlurView>
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 100,
    left: 16,
    right: 16,
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  blurContainer: {
    borderRadius: 20,
    overflow: 'hidden',
  },
  gradientBackground: {
    borderRadius: 20,
    padding: 2,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(10px)',
  },
  albumArtContainer: {
    position: 'relative',
    marginRight: 12,
  },
  albumArt: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  playingIndicator: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#4CAF50',
    borderWidth: 2,
    borderColor: 'white',
  },
  trackInfo: {
    flex: 1,
    marginRight: 12,
  },
  trackTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
    letterSpacing: 0.3,
  },
  trackArtist: {
    fontSize: 13,
    opacity: 0.8,
    marginBottom: 8,
    fontWeight: '500',
  },
  progressContainer: {
    height: 3,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    borderRadius: 2,
    width: '30%', // This will be animated
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  controlButton: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  playButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    elevation: 6,
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.4,
    shadowRadius: 6,
  },
  volumeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    elevation: 2,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
});