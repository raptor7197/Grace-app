import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Platform,
  ImageBackground,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import * as Haptics from 'expo-haptics';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  withSequence,
  withRepeat,
  interpolate,
  runOnJS,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { useTheme } from './ThemeProvider';

const { width, height } = Dimensions.get('window');

interface VerseCardProps {
  verse: {
    text: string;
    reference: string;
    context?: string;
    backgroundImageUrl?: string;
    verseImageUrl?: string; // Make optional
    spiritualTheme?: string; // Make optional
  };
  interactions: {
    liked: boolean;
    saved: boolean;
    shared: boolean;
  };
  onLike: () => void;
  onSave: () => void;
  onShare: () => void;
  onLearnMore: () => void;
  onListen: () => void;
}

const THEME_COLORS = {
  Hope: '#FFD700',
  Peace: '#87CEEB',
  Forgiveness: '#DDA0DD',
  Healing: '#98FB98',
  Faith: '#F0E68C',
  Grief: '#D3D3D3',
};

const THEME_ICONS = {
  Hope: 'sunny',
  Peace: 'leaf',
  Forgiveness: 'heart',
  Healing: 'medical',
  Faith: 'star',
  Grief: 'flower',
};

export function VerseCard({
  verse,
  interactions,
  onLike,
  onSave,
  onShare,
  onLearnMore,
  onListen,
}: VerseCardProps) {
  const { currentTheme } = useTheme();
  const [isPlaying, setIsPlaying] = useState(false);

  // Animation values
  const cardScale = useSharedValue(1);
  const cardOpacity = useSharedValue(0);
  const verseOpacity = useSharedValue(0);
  const actionsOpacity = useSharedValue(0);
  const themeIndicatorScale = useSharedValue(0);
  const likeButtonScale = useSharedValue(1);
  const saveButtonScale = useSharedValue(1);
  const shareButtonScale = useSharedValue(1);
  const playButtonScale = useSharedValue(1);
  const learnMoreScale = useSharedValue(1);
  const shimmerAnimation = useSharedValue(0);

  // Entry animations
  useEffect(() => {
    cardOpacity.value = withTiming(1, { duration: 800 });
    cardScale.value = withSpring(1, { damping: 15, stiffness: 200 });
    
    // Staggered animations
    setTimeout(() => {
      themeIndicatorScale.value = withSpring(1, { damping: 12, stiffness: 300 });
    }, 200);
    
    setTimeout(() => {
      verseOpacity.value = withTiming(1, { duration: 600 });
    }, 400);
    
    setTimeout(() => {
      actionsOpacity.value = withTiming(1, { duration: 500 });
    }, 600);
  }, []);

  // Shimmer effect for playing state
  useEffect(() => {
    if (isPlaying) {
      shimmerAnimation.value = withRepeat(
        withTiming(1, { duration: 2000 }),
        -1,
        false
      );
    } else {
      shimmerAnimation.value = withTiming(0, { duration: 300 });
    }
  }, [isPlaying]);

  if (!currentTheme) return null;

  const handleHapticFeedback = () => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  const getBackgroundGradient = () => {
    switch (currentTheme.backgroundType) {
      case 'cathedral':
        return ['rgba(15, 15, 35, 0.75)', 'rgba(26, 26, 46, 0.85)', 'rgba(44, 44, 84, 0.75)'] as const;
      case 'heavenly':
        return ['rgba(248, 248, 255, 0.65)', 'rgba(240, 248, 255, 0.75)', 'rgba(135, 206, 235, 0.65)'] as const;
      case 'stainedGlass':
        return ['rgba(25, 25, 112, 0.75)', 'rgba(65, 105, 225, 0.7)', 'rgba(139, 0, 0, 0.75)'] as const;
      case 'nature':
        return ['rgba(34, 139, 34, 0.65)', 'rgba(50, 205, 50, 0.6)', 'rgba(144, 238, 144, 0.65)'] as const;
      default:
        return ['rgba(15, 15, 35, 0.75)', 'rgba(26, 26, 46, 0.85)', 'rgba(44, 44, 84, 0.75)'] as const;
    }
  };

  const getThemeOverlay = () => {
    switch (currentTheme.backgroundType) {
      case 'cathedral':
        return ['rgba(15, 15, 35, 0.85)', 'rgba(26, 26, 46, 0.9)', 'rgba(44, 44, 84, 0.85)'] as const;
      case 'heavenly':
        return ['rgba(248, 248, 255, 0.75)', 'rgba(240, 248, 255, 0.8)', 'rgba(135, 206, 235, 0.7)'] as const;
      case 'stainedGlass':
        return ['rgba(25, 25, 112, 0.85)', 'rgba(65, 105, 225, 0.8)', 'rgba(139, 0, 0, 0.85)'] as const;
      case 'nature':
        return ['rgba(34, 139, 34, 0.75)', 'rgba(50, 205, 50, 0.7)', 'rgba(144, 238, 144, 0.75)'] as const;
      default:
        return ['rgba(15, 15, 35, 0.85)', 'rgba(26, 26, 46, 0.9)', 'rgba(44, 44, 84, 0.85)'] as const;
    }
  };

  const handleAction = (action: () => void, buttonType: 'like' | 'save' | 'share' | 'play' | 'learnMore') => {
    handleHapticFeedback();
    
    // Button press animations
    switch (buttonType) {
      case 'like':
        likeButtonScale.value = withSequence(
          withTiming(0.9, { duration: 100 }),
          withSpring(1, { damping: 10, stiffness: 300 })
        );
        break;
      case 'save':
        saveButtonScale.value = withSequence(
          withTiming(0.9, { duration: 100 }),
          withSpring(1, { damping: 10, stiffness: 300 })
        );
        break;
      case 'share':
        shareButtonScale.value = withSequence(
          withTiming(0.9, { duration: 100 }),
          withSpring(1, { damping: 10, stiffness: 300 })
        );
        break;
      case 'play':
        playButtonScale.value = withSequence(
          withTiming(0.9, { duration: 100 }),
          withSpring(1, { damping: 10, stiffness: 300 })
        );
        break;
      case 'learnMore':
        learnMoreScale.value = withSequence(
          withTiming(0.95, { duration: 100 }),
          withSpring(1, { damping: 10, stiffness: 300 })
        );
        break;
    }
    
    action();
  };

  const themeColor = THEME_COLORS[verse.spiritualTheme as keyof typeof THEME_COLORS] || currentTheme.colors.accent;
  const themeIcon = THEME_ICONS[verse.spiritualTheme as keyof typeof THEME_ICONS] || 'star';

  // Animated styles
  const cardAnimatedStyle = useAnimatedStyle(() => ({
    opacity: cardOpacity.value,
    transform: [{ scale: cardScale.value }],
  }));

  const themeIndicatorAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: themeIndicatorScale.value }],
  }));

  const verseAnimatedStyle = useAnimatedStyle(() => ({
    opacity: verseOpacity.value,
  }));

  const actionsAnimatedStyle = useAnimatedStyle(() => ({
    opacity: actionsOpacity.value,
  }));

  const likeButtonAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: likeButtonScale.value }],
  }));

  const saveButtonAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: saveButtonScale.value }],
  }));

  const shareButtonAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: shareButtonScale.value }],
  }));

  const playButtonAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: playButtonScale.value }],
  }));

  const learnMoreAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: learnMoreScale.value }],
  }));

  const shimmerAnimatedStyle = useAnimatedStyle(() => ({
    opacity: interpolate(shimmerAnimation.value, [0, 0.5, 1], [0, 0.3, 0]),
  }));

  // Gesture handlers
  const panGesture = Gesture.Pan()
    .onUpdate((event) => {
      // Allow subtle card movement
      const scale = Math.max(0.98, 1 - Math.abs(event.translationY) / 1000);
      cardScale.value = withTiming(scale, { duration: 100 });
    })
    .onEnd(() => {
      cardScale.value = withSpring(1, { damping: 15, stiffness: 200 });
    });

  const renderContent = () => (
    <LinearGradient
      colors={getThemeOverlay()}
      style={styles.gradient}
    >
      <View style={styles.content}>
        {/* Spiritual Theme Indicator - only show if theme exists */}
        {verse.spiritualTheme && (
          <Animated.View style={themeIndicatorAnimatedStyle}>
            <BlurView intensity={30} style={styles.themeIndicator}>
              <View style={[styles.themeTag, { backgroundColor: themeColor }]}>
                <Ionicons name={themeIcon as any} size={16} color="#000" />
                <Text style={styles.themeText}>{verse.spiritualTheme}</Text>
              </View>
            </BlurView>
          </Animated.View>
        )}

        {/* Main Verse */}
        <Animated.View style={verseAnimatedStyle}>
          <BlurView intensity={25} style={styles.verseContainer}>
            {isPlaying && (
              <Animated.View style={[styles.shimmerOverlay, shimmerAnimatedStyle]} />
            )}
            <Text style={[styles.verseText, { color: currentTheme.colors.text }]}>
              "{verse.text}"
            </Text>
            <Text style={[styles.reference, { color: currentTheme.colors.accent }]}>
              — {verse.reference}
            </Text>
          </BlurView>
        </Animated.View>

        {/* Context */}
        {verse.context && (
          <Animated.View style={verseAnimatedStyle}>
            <BlurView intensity={30} style={styles.contextContainer}>
              <Text style={[styles.contextText, { color: currentTheme.colors.text }]}>
                {verse.context}
              </Text>
            </BlurView>
          </Animated.View>
        )}

        {/* Action Buttons */}
        <Animated.View style={actionsAnimatedStyle}>
          <BlurView intensity={25} style={styles.actionsContainer}>
            <Animated.View style={likeButtonAnimatedStyle}>
              <TouchableOpacity
                style={[styles.actionButton, { backgroundColor: currentTheme.colors.primary + '50' }]}
                onPress={() => handleAction(onLike, 'like')}
                activeOpacity={0.8}
              >
                <Ionicons
                  name={interactions.liked ? "heart" : "heart-outline"}
                  size={24}
                  color={interactions.liked ? "#FF6B6B" : currentTheme.colors.accent}
                />
              </TouchableOpacity>
            </Animated.View>

            <Animated.View style={saveButtonAnimatedStyle}>
              <TouchableOpacity
                style={[styles.actionButton, { backgroundColor: currentTheme.colors.primary + '50' }]}
                onPress={() => handleAction(onSave, 'save')}
                activeOpacity={0.8}
              >
                <Ionicons
                  name={interactions.saved ? "bookmark" : "bookmark-outline"}
                  size={24}
                  color={interactions.saved ? currentTheme.colors.accent : currentTheme.colors.text}
                />
              </TouchableOpacity>
            </Animated.View>

            <Animated.View style={shareButtonAnimatedStyle}>
              <TouchableOpacity
                style={[styles.actionButton, { backgroundColor: currentTheme.colors.primary + '50' }]}
                onPress={() => handleAction(onShare, 'share')}
                activeOpacity={0.8}
              >
                <Ionicons
                  name="share-outline"
                  size={24}
                  color={currentTheme.colors.text}
                />
              </TouchableOpacity>
            </Animated.View>

            <Animated.View style={playButtonAnimatedStyle}>
              <TouchableOpacity
                style={[styles.actionButton, { backgroundColor: currentTheme.colors.primary + '50' }]}
                onPress={() => {
                  handleAction(onListen, 'play');
                  setIsPlaying(!isPlaying);
                }}
                activeOpacity={0.8}
              >
                <Ionicons
                  name={isPlaying ? "pause" : "play"}
                  size={24}
                  color={currentTheme.colors.accent}
                />
              </TouchableOpacity>
            </Animated.View>
          </BlurView>
        </Animated.View>

        {/* Learn More Button */}
        <Animated.View style={[learnMoreAnimatedStyle, actionsAnimatedStyle]}>
          <TouchableOpacity
            style={[styles.learnMoreButton, { backgroundColor: currentTheme.colors.accent }]}
            onPress={() => handleAction(onLearnMore, 'learnMore')}
            activeOpacity={0.8}
          >
            <Ionicons name="book-outline" size={20} color={currentTheme.colors.background} />
            <Text style={[styles.learnMoreText, { color: currentTheme.colors.background }]}>
              Learn More
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </LinearGradient>
  );

  return (
    <GestureDetector gesture={panGesture}>
      <Animated.View style={[styles.container, cardAnimatedStyle]}>
        <ImageBackground
          source={{ uri: verse.verseImageUrl || verse.backgroundImageUrl || "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80" }}
          style={styles.backgroundImage}
          resizeMode="cover"
        >
          {renderContent()}
        </ImageBackground>
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    minHeight: height * 0.75,
    borderRadius: 20,
    margin: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 15,
  },
  backgroundImage: {
    flex: 1,
    width: '100%',
    minHeight: height * 0.75,
  },
  gradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
    paddingVertical: 60,
  },
  themeIndicator: {
    position: 'absolute',
    top: 60,
    alignSelf: 'center',
    borderRadius: 20,
    overflow: 'hidden',
  },
  themeTag: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  themeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#000',
    marginLeft: 6,
  },
  verseContainer: {
    alignItems: 'center',
    marginBottom: 40,
    padding: 32,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.4)',
    boxShadow: '0px 8px 16px rgba(0, 0, 0, 0.4)',
    elevation: 12,
    backdropFilter: 'blur(10px)',
  },
  verseText: {
    fontSize: 28,
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
    textAlign: 'center',
    lineHeight: 40,
    marginBottom: 24,
    fontStyle: 'italic',
    fontWeight: '300',
    ...(Platform.OS === 'ios' && {
      textShadowColor: 'rgba(0, 0, 0, 0.8)',
      textShadowOffset: { width: 2, height: 2 },
      textShadowRadius: 4,
    }),
  },
  reference: {
    fontSize: 20,
    fontWeight: '600',
    textAlign: 'center',
    ...(Platform.OS === 'ios' && {
      textShadowColor: 'rgba(0, 0, 0, 0.8)',
      textShadowOffset: { width: 1, height: 1 },
      textShadowRadius: 3,
    }),
  },
  contextContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 18,
    padding: 24,
    marginBottom: 40,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.4)',
    boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.3)',
    elevation: 6,
    backdropFilter: 'blur(8px)',
  },
  contextText: {
    fontSize: 17,
    textAlign: 'center',
    lineHeight: 26,
    opacity: 0.95,
    ...(Platform.OS === 'ios' && {
      textShadowColor: 'rgba(0, 0, 0, 0.6)',
      textShadowOffset: { width: 1, height: 1 },
      textShadowRadius: 2,
    }),
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 30,
    padding: 20,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.3)',
    elevation: 6,
    backdropFilter: 'blur(8px)',
  },
  actionButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    boxShadow: '0px 6px 12px rgba(0, 0, 0, 0.4)',
    elevation: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.5)',
    backdropFilter: 'blur(5px)',
  },
  learnMoreButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 28,
    boxShadow: '0px 8px 16px rgba(0, 0, 0, 0.5)',
    elevation: 15,
  },
  learnMoreText: {
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 10,
  },
  shimmerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 24,
  },
});