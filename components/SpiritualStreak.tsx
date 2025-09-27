import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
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
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { useTheme } from './ThemeProvider';
import { useQuery } from 'convex/react';
import { api } from '@/convex/_generated/api';

interface SpiritualStreakProps {
  userId: string;
  onReflectionPress: () => void;
  hasReflectedToday: boolean;
}

export function SpiritualStreak({ userId, onReflectionPress, hasReflectedToday }: SpiritualStreakProps) {
  const { currentTheme } = useTheme();
  const streak = useQuery(api.verses.getSpiritualStreak, { userId });

  // Animation values
  const containerScale = useSharedValue(0.9);
  const containerOpacity = useSharedValue(0);
  const emojiScale = useSharedValue(0);
  const emojiRotation = useSharedValue(0);
  const streakNumberScale = useSharedValue(0);
  const statsOpacity = useSharedValue(0);
  const messageOpacity = useSharedValue(0);
  const buttonScale = useSharedValue(1);
  const pulseAnimation = useSharedValue(1);
  const progressWidth = useSharedValue(0);

  // Entry animations
  useEffect(() => {
    if (streak) {
      containerOpacity.value = withTiming(1, { duration: 600 });
      containerScale.value = withSpring(1, { damping: 15, stiffness: 200 });
      
      // Staggered animations
      setTimeout(() => {
        emojiScale.value = withSpring(1, { damping: 12, stiffness: 300 });
        emojiRotation.value = withSpring(360, { damping: 15, stiffness: 200 });
      }, 200);
      
      setTimeout(() => {
        streakNumberScale.value = withSpring(1, { damping: 10, stiffness: 300 });
      }, 400);
      
      setTimeout(() => {
        statsOpacity.value = withTiming(1, { duration: 500 });
      }, 600);
      
      setTimeout(() => {
        messageOpacity.value = withTiming(1, { duration: 500 });
      }, 800);
      
      // Progress animation
      setTimeout(() => {
        progressWidth.value = withTiming(1, { duration: 1000 });
      }, 1000);
    }
  }, [streak]);

  // Pulse animation for streak
  useEffect(() => {
    if (streak && streak.currentStreak > 0) {
      pulseAnimation.value = withRepeat(
        withSequence(
          withTiming(1.1, { duration: 1500 }),
          withTiming(1, { duration: 1500 })
        ),
        -1,
        false
      );
    }
  }, [streak]);

  // Animated styles - must be called before early return
  const containerAnimatedStyle = useAnimatedStyle(() => ({
    opacity: containerOpacity.value,
    transform: [{ scale: containerScale.value }],
  }));

  const emojiAnimatedStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: emojiScale.value * pulseAnimation.value },
      { rotate: `${emojiRotation.value}deg` }
    ],
  }));

  const streakNumberAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: streakNumberScale.value }],
  }));

  const statsAnimatedStyle = useAnimatedStyle(() => ({
    opacity: statsOpacity.value,
  }));

  const messageAnimatedStyle = useAnimatedStyle(() => ({
    opacity: messageOpacity.value,
  }));

  const buttonAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: buttonScale.value }],
  }));

  const progressAnimatedStyle = useAnimatedStyle(() => ({
    width: `${progressWidth.value * 100}%`,
  }));

  // Gesture handlers - must be called before early return
  const panGesture = Gesture.Pan()
    .onUpdate((event) => {
      const scale = Math.max(0.98, 1 - Math.abs(event.translationY) / 1000);
      containerScale.value = withTiming(scale, { duration: 100 });
    })
    .onEnd(() => {
      containerScale.value = withSpring(1, { damping: 15, stiffness: 200 });
    });

  // Early return after all hooks are declared
  if (!currentTheme || !streak) return null;

  const handleHapticFeedback = () => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  const getStreakEmoji = (streakCount: number) => {
    if (streakCount === 0) return '🌱';
    if (streakCount < 7) return '🌿';
    if (streakCount < 30) return '🌳';
    if (streakCount < 100) return '🏆';
    return '👑';
  };

  const getStreakMessage = (streakCount: number) => {
    if (streakCount === 0) return 'Start your spiritual journey';
    if (streakCount === 1) return 'Great start! Keep growing';
    if (streakCount < 7) return 'Building a holy habit';
    if (streakCount < 30) return 'Strong in faith!';
    if (streakCount < 100) return 'Spiritual warrior!';
    return 'Saint-like devotion!';
  };

  const handleButtonPress = () => {
    handleHapticFeedback();
    buttonScale.value = withSequence(
      withTiming(0.95, { duration: 100 }),
      withSpring(1, { damping: 10, stiffness: 300 })
    );
    onReflectionPress();
  };

  return (
    <GestureDetector gesture={panGesture}>
      <Animated.View style={[styles.container, containerAnimatedStyle]}>
        <BlurView intensity={20} style={styles.blurContainer}>
          <LinearGradient
            colors={[
              currentTheme.colors.accent + '20',
              currentTheme.colors.primary + '30',
            ]}
            style={styles.gradient}
          >
            <View style={styles.content}>
              {/* Streak Display */}
              <View style={styles.streakDisplay}>
                <Animated.Text style={[styles.streakEmoji, emojiAnimatedStyle]}>
                  {getStreakEmoji(streak.currentStreak)}
                </Animated.Text>
                <View style={styles.streakInfo}>
                  <Animated.Text style={[styles.streakNumber, { color: currentTheme.colors.accent }, streakNumberAnimatedStyle]}>
                    {streak.currentStreak}
                  </Animated.Text>
                  <Text style={[styles.streakLabel, { color: currentTheme.colors.text }]}>
                    Day Streak
                  </Text>
                </View>
              </View>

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

              {/* Stats */}
              <Animated.View style={[styles.stats, statsAnimatedStyle]}>
                <View style={styles.statItem}>
                  <Text style={[styles.statNumber, { color: currentTheme.colors.text }]}>
                    {streak.longestStreak}
                  </Text>
                  <Text style={[styles.statLabel, { color: currentTheme.colors.text }]}>
                    Best
                  </Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={[styles.statNumber, { color: currentTheme.colors.text }]}>
                    {streak.totalReflections}
                  </Text>
                  <Text style={[styles.statLabel, { color: currentTheme.colors.text }]}>
                    Total
                  </Text>
                </View>
              </Animated.View>

              {/* Message */}
              <Animated.Text style={[styles.message, { color: currentTheme.colors.text }, messageAnimatedStyle]}>
                {getStreakMessage(streak.currentStreak)}
              </Animated.Text>

              {/* Action Button */}
              <Animated.View style={buttonAnimatedStyle}>
                <TouchableOpacity
                  style={[
                    styles.actionButton,
                    {
                      backgroundColor: hasReflectedToday 
                        ? currentTheme.colors.primary + '60'
                        : currentTheme.colors.accent,
                    }
                  ]}
                  onPress={handleButtonPress}
                  activeOpacity={0.8}
                >
                  <Ionicons 
                    name={hasReflectedToday ? "checkmark-circle" : "create"} 
                    size={20} 
                    color={currentTheme.colors.background} 
                  />
                  <Text style={[styles.actionButtonText, { color: currentTheme.colors.background }]}>
                    {hasReflectedToday ? 'View Reflection' : 'Daily Reflection'}
                  </Text>
                </TouchableOpacity>
              </Animated.View>
            </View>
          </LinearGradient>
        </BlurView>
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  container: {
    margin: 16,
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 8,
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
  gradient: {
    padding: 20,
  },
  content: {
    alignItems: 'center',
  },
  streakDisplay: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  streakEmoji: {
    fontSize: 40,
    marginRight: 16,
  },
  streakInfo: {
    alignItems: 'center',
  },
  streakNumber: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  streakLabel: {
    fontSize: 14,
    fontWeight: '500',
    opacity: 0.8,
  },
  stats: {
    flexDirection: 'row',
    gap: 32,
    marginBottom: 12,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 20,
    fontWeight: '600',
  },
  statLabel: {
    fontSize: 12,
    opacity: 0.7,
  },
  message: {
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
    marginBottom: 20,
    opacity: 0.9,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 20,
    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.25)',
    elevation: 5,
  },
  actionButtonText: {
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  progressContainer: {
    height: 4,
    borderRadius: 2,
    overflow: 'hidden',
    width: '100%',
    marginBottom: 16,
  },
  progressBar: {
    height: '100%',
    borderRadius: 2,
    width: '30%', // This will be animated
  },
});