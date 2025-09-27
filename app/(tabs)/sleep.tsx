import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import * as Haptics from 'expo-haptics';
import { useQuery } from 'convex/react';
import { api } from '@/convex/_generated/api';
import { ThemeProvider, useTheme } from '@/components/ThemeProvider';

const USER_ID = "demo-user-123";

const TIMER_OPTIONS = [
  { label: '10 min', value: 10 },
  { label: '20 min', value: 20 },
  { label: '30 min', value: 30 },
  { label: '60 min', value: 60 },
];

function SleepContent() {
  const { currentTheme } = useTheme();
  const [selectedTimer, setSelectedTimer] = useState(20);
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<'psalms' | 'jesus' | 'prayers'>('psalms');
  
  const sleepAudio = useQuery(api.sleepAid.getSleepAudio);

  if (!currentTheme || !sleepAudio) {
    return <View style={styles.loading} />;
  }

  const handleHapticFeedback = () => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  const filteredAudio = sleepAudio.filter(audio => audio.category === selectedCategory);

  const categories = [
    { key: 'psalms' as const, label: 'Psalms', icon: 'book-outline' },
    { key: 'jesus' as const, label: 'Words of Jesus', icon: 'heart-outline' },
    { key: 'prayers' as const, label: 'Prayers', icon: 'flower-outline' },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <LinearGradient
        colors={[
          '#0F0F23', // Deep night blue
          '#1A1A2E', // Darker blue
          '#16213E', // Navy blue
        ]}
        style={styles.backgroundGradient}
      >
        <LinearGradient
          colors={[
            currentTheme.colors.background + '90',
            currentTheme.colors.background + 'CC',
          ]}
          style={styles.gradient}
        >
          <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
            {/* Header */}
            <View style={styles.header}>
              <Ionicons name="moon" size={32} color={currentTheme.colors.accent} />
              <Text style={[styles.title, { color: currentTheme.colors.text }]}>
                Sleep in Peace
              </Text>
              <Text style={[styles.subtitle, { color: currentTheme.colors.text }]}>
                Let God's word bring you rest
              </Text>
            </View>

            {/* Timer Selection */}
            <BlurView intensity={20} style={styles.section}>
              <Text style={[styles.sectionTitle, { color: currentTheme.colors.text }]}>
                Sleep Timer
              </Text>
              <View style={styles.timerOptions}>
                {TIMER_OPTIONS.map((option) => (
                  <TouchableOpacity
                    key={option.value}
                    style={[
                      styles.timerButton,
                      {
                        backgroundColor: selectedTimer === option.value
                          ? currentTheme.colors.accent
                          : currentTheme.colors.primary + '30',
                      }
                    ]}
                    onPress={() => {
                      handleHapticFeedback();
                      setSelectedTimer(option.value);
                    }}
                  >
                    <Text
                      style={[
                        styles.timerButtonText,
                        {
                          color: selectedTimer === option.value
                            ? currentTheme.colors.background
                            : currentTheme.colors.text,
                        }
                      ]}
                    >
                      {option.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </BlurView>

            {/* Category Selection */}
            <BlurView intensity={20} style={styles.section}>
              <Text style={[styles.sectionTitle, { color: currentTheme.colors.text }]}>
                Choose Your Peace
              </Text>
              <View style={styles.categoryOptions}>
                {categories.map((category) => (
                  <TouchableOpacity
                    key={category.key}
                    style={[
                      styles.categoryButton,
                      {
                        backgroundColor: selectedCategory === category.key
                          ? currentTheme.colors.accent + '40'
                          : currentTheme.colors.primary + '20',
                        borderColor: selectedCategory === category.key
                          ? currentTheme.colors.accent
                          : 'transparent',
                      }
                    ]}
                    onPress={() => {
                      handleHapticFeedback();
                      setSelectedCategory(category.key);
                    }}
                  >
                    <Ionicons
                      name={category.icon as any}
                      size={24}
                      color={currentTheme.colors.accent}
                    />
                    <Text style={[styles.categoryButtonText, { color: currentTheme.colors.text }]}>
                      {category.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </BlurView>

            {/* Audio List */}
            <BlurView intensity={20} style={styles.section}>
              <Text style={[styles.sectionTitle, { color: currentTheme.colors.text }]}>
                Tonight's Selection
              </Text>
              {filteredAudio.map((audio) => (
                <TouchableOpacity
                  key={audio._id}
                  style={[styles.audioItem, { backgroundColor: currentTheme.colors.primary + '20' }]}
                  onPress={() => {
                    handleHapticFeedback();
                    setIsPlaying(!isPlaying);
                  }}
                >
                  <View style={styles.audioInfo}>
                    <Text style={[styles.audioTitle, { color: currentTheme.colors.text }]}>
                      {audio.title}
                    </Text>
                    <Text style={[styles.audioDescription, { color: currentTheme.colors.text }]}>
                      {audio.description}
                    </Text>
                    <Text style={[styles.audioDuration, { color: currentTheme.colors.accent }]}>
                      {audio.duration} minutes
                    </Text>
                  </View>
                  <TouchableOpacity
                    style={[styles.playButton, { backgroundColor: currentTheme.colors.accent }]}
                    onPress={() => {
                      handleHapticFeedback();
                      setIsPlaying(!isPlaying);
                    }}
                  >
                    <Ionicons
                      name={isPlaying ? "pause" : "play"}
                      size={20}
                      color={currentTheme.colors.background}
                    />
                  </TouchableOpacity>
                </TouchableOpacity>
              ))}
            </BlurView>

            {/* Start Sleep Session */}
            <TouchableOpacity
              style={[styles.startButton, { backgroundColor: currentTheme.colors.accent }]}
              onPress={() => {
                handleHapticFeedback();
                // Start sleep session
              }}
            >
              <Ionicons name="bed" size={24} color={currentTheme.colors.background} />
              <Text style={[styles.startButtonText, { color: currentTheme.colors.background }]}>
                Begin Sleep Session
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </LinearGradient>
      </LinearGradient>
    </SafeAreaView>
  );
}

export default function Sleep() {
  return (
    <ThemeProvider userId={USER_ID}>
      <SleepContent />
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loading: {
    flex: 1,
    backgroundColor: '#0F0F23',
  },
  backgroundGradient: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    alignItems: 'center',
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    opacity: 0.8,
    textAlign: 'center',
  },
  section: {
    margin: 16,
    padding: 20,
    borderRadius: 16,
    overflow: 'hidden',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 16,
    textAlign: 'center',
  },
  timerOptions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
    gap: 12,
  },
  timerButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
    minWidth: 70,
    alignItems: 'center',
  },
  timerButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  categoryOptions: {
    gap: 12,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
  },
  categoryButtonText: {
    fontSize: 16,
    fontWeight: '500',
    marginLeft: 12,
  },
  audioItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  audioInfo: {
    flex: 1,
  },
  audioTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  audioDescription: {
    fontSize: 14,
    opacity: 0.8,
    marginBottom: 4,
  },
  audioDuration: {
    fontSize: 12,
    fontWeight: '500',
  },
  playButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
  },
  startButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    margin: 16,
    padding: 20,
    borderRadius: 16,
    boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.3)',
    elevation: 8,
  },
  startButtonText: {
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 12,
  },
});