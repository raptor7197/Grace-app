import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Platform,
  Alert,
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
  interpolate,
  runOnJS,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { useTheme } from './ThemeProvider';
import { useMutation, useQuery } from 'convex/react';
import { api } from '@/convex/_generated/api';
import { Id } from '@/convex/_generated/dataModel';

interface ReflectionModalProps {
  isVisible: boolean;
  onClose: () => void;
  verseId: Id<"verses">;
  userId: string;
  verseText: string;
  spiritualTheme?: string; // Make optional
}

const REFLECTION_PROMPTS = [
  "How did this verse make you feel today?",
  "What's one thing you're grateful for?",
  "How can you apply this verse to your life?",
  "What is God teaching you through this scripture?",
  "How does this verse bring you peace?",
  "What hope does this verse give you?",
];

const THEME_COLORS = {
  Hope: '#FFD700',
  Peace: '#87CEEB',
  Forgiveness: '#DDA0DD',
  Healing: '#98FB98',
  Faith: '#F0E68C',
  Grief: '#D3D3D3',
};

export function ReflectionModal({
  isVisible,
  onClose,
  verseId,
  userId,
  verseText,
  spiritualTheme,
}: ReflectionModalProps) {
  const { currentTheme } = useTheme();
  const [reflection, setReflection] = useState('');
  const [gratitude, setGratitude] = useState('');
  const [feeling, setFeeling] = useState('');
  const [currentPrompt, setCurrentPrompt] = useState(0);
  const [isSaving, setIsSaving] = useState(false);

  // Animation values
  const modalScale = useSharedValue(0.9);
  const modalOpacity = useSharedValue(0);
  const headerOpacity = useSharedValue(0);
  const sectionsOpacity = useSharedValue(0);
  const buttonScale = useSharedValue(1);
  const shuffleButtonScale = useSharedValue(1);
  const closeButtonScale = useSharedValue(1);
  const progressWidth = useSharedValue(0);

  const existingReflection = useQuery(api.verses.getTodaysReflection, { userId });
  const saveReflection = useMutation(api.verses.saveReflection);

  useEffect(() => {
    if (existingReflection) {
      setReflection(existingReflection.reflection || '');
      setGratitude(existingReflection.gratitude || '');
      setFeeling(existingReflection.feeling || '');
    }
  }, [existingReflection]);

  // Entry animations
  useEffect(() => {
    if (isVisible) {
      modalOpacity.value = withTiming(1, { duration: 300 });
      modalScale.value = withSpring(1, { damping: 15, stiffness: 200 });
      
      // Staggered animations
      setTimeout(() => {
        headerOpacity.value = withTiming(1, { duration: 500 });
      }, 200);
      
      setTimeout(() => {
        sectionsOpacity.value = withTiming(1, { duration: 600 });
      }, 400);
      
      setTimeout(() => {
        progressWidth.value = withTiming(1, { duration: 800 });
      }, 600);
    } else {
      modalOpacity.value = withTiming(0, { duration: 200 });
      modalScale.value = withTiming(0.9, { duration: 200 });
      headerOpacity.value = withTiming(0, { duration: 200 });
      sectionsOpacity.value = withTiming(0, { duration: 200 });
    }
  }, [isVisible]);

  // Animated styles - must be called before early return
  const modalAnimatedStyle = useAnimatedStyle(() => ({
    opacity: modalOpacity.value,
    transform: [{ scale: modalScale.value }],
  }));

  const headerAnimatedStyle = useAnimatedStyle(() => ({
    opacity: headerOpacity.value,
  }));

  const sectionsAnimatedStyle = useAnimatedStyle(() => ({
    opacity: sectionsOpacity.value,
  }));

  const buttonAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: buttonScale.value }],
  }));

  const shuffleButtonAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: shuffleButtonScale.value }],
  }));

  const closeButtonAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: closeButtonScale.value }],
  }));

  const progressAnimatedStyle = useAnimatedStyle(() => ({
    width: `${progressWidth.value * 100}%`,
  }));

  // Early return after all hooks are declared
  if (!currentTheme) return null;

  const handleHapticFeedback = () => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  const handleSave = async () => {
    if (!reflection.trim()) {
      Alert.alert('Reflection Required', 'Please write a reflection before saving.');
      return;
    }

    setIsSaving(true);
    try {
      await saveReflection({
        userId,
        verseId,
        reflection: reflection.trim(),
        gratitude: gratitude.trim() || undefined,
        feeling: feeling.trim() || undefined,
      });

      handleHapticFeedback();
      Alert.alert(
        '🙏 Reflection Saved',
        'Your spiritual reflection has been saved privately. Keep growing in faith!',
        [{ text: 'Amen', onPress: onClose }]
      );
    } catch (error) {
      console.error('Failed to save reflection:', error);
      Alert.alert('Error', 'Failed to save your reflection. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const nextPrompt = () => {
    handleHapticFeedback();
    shuffleButtonScale.value = withSequence(
      withTiming(0.9, { duration: 100 }),
      withSpring(1, { damping: 10, stiffness: 300 })
    );
    setCurrentPrompt((prev) => (prev + 1) % REFLECTION_PROMPTS.length);
  };

  const handleClose = () => {
    handleHapticFeedback();
    closeButtonScale.value = withSequence(
      withTiming(0.9, { duration: 100 }),
      withSpring(1, { damping: 10, stiffness: 300 })
    );
    onClose();
  };

  const handleSavePress = () => {
    handleHapticFeedback();
    buttonScale.value = withSequence(
      withTiming(0.95, { duration: 100 }),
      withSpring(1, { damping: 10, stiffness: 300 })
    );
    handleSave();
  };

  const themeColor = THEME_COLORS[spiritualTheme as keyof typeof THEME_COLORS] || currentTheme.colors.accent;

  return (
    <Modal
      visible={isVisible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={handleClose}
    >
      <Animated.View style={[styles.container, modalAnimatedStyle]}>
        <LinearGradient
          colors={[
            currentTheme.colors.background,
            currentTheme.colors.primary + '40',
            currentTheme.colors.secondary + '60',
          ]}
          style={styles.gradientContainer}
        >
          <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
            {/* Header */}
            <Animated.View style={headerAnimatedStyle}>
              <BlurView intensity={20} style={styles.header}>
                <Animated.View style={closeButtonAnimatedStyle}>
                  {/* <TouchableOpacity
                    style={[styles.closeButton, { backgroundColor: currentTheme.colors.primary + '40' }]}
                    onPress={handleClose}
                    activeOpacity={0.8}
                  > */}
                    {/* <Ionicons name="close" size={24} color={currentTheme.colors.text} /> */}
                  {/* </TouchableOpacity> */}
                </Animated.View>
                
                <View style={styles.headerContent}>
                  {spiritualTheme && (
                    <View style={[styles.themeIndicator, { backgroundColor: themeColor }]}>
                      <Text style={styles.themeText}>{spiritualTheme}</Text>
                    </View>
                  )}
                  <Text style={[styles.title, { color: currentTheme.colors.text }]}>
                    Daily Reflection
                  </Text>
                  <Text style={[styles.subtitle, { color: currentTheme.colors.text }]}>
                    A private moment with God
                  </Text>
                </View>
              </BlurView>
            </Animated.View>

            {/* Verse Preview */}
            <Animated.View style={sectionsAnimatedStyle}>
              <BlurView intensity={20} style={styles.section}>
                <Text style={[styles.versePreview, { color: currentTheme.colors.text }]}>
                  "{verseText}"
                </Text>
              </BlurView>
            </Animated.View>

            {/* Reflection Prompt */}
            <Animated.View style={sectionsAnimatedStyle}>
              <BlurView intensity={20} style={styles.section}>
                <View style={styles.promptHeader}>
                  <Text style={[styles.sectionTitle, { color: currentTheme.colors.text }]}>
                    Reflect & Grow
                  </Text>
                  <Animated.View style={shuffleButtonAnimatedStyle}>
                    <TouchableOpacity
                      style={[styles.shuffleButton, { backgroundColor: themeColor + '30' }]}
                      onPress={nextPrompt}
                      activeOpacity={0.8}
                    >
                      <Ionicons name="shuffle" size={16} color={themeColor} />
                    </TouchableOpacity>
                  </Animated.View>
                </View>
                
                <Text style={[styles.prompt, { color: currentTheme.colors.accent }]}>
                  {REFLECTION_PROMPTS[currentPrompt]}
                </Text>
                
                <TextInput
                  style={[
                    styles.textInput,
                    {
                      backgroundColor: currentTheme.colors.primary + '20',
                      color: currentTheme.colors.text,
                      borderColor: themeColor + '40',
                    }
                  ]}
                  placeholder="Write your reflection here... (1-2 sentences)"
                  placeholderTextColor={currentTheme.colors.text + '60'}
                  value={reflection}
                  onChangeText={setReflection}
                  multiline
                  numberOfLines={3}
                  maxLength={200}
                />
                <Text style={[styles.charCount, { color: currentTheme.colors.text }]}>
                  {reflection.length}/200
                </Text>
              </BlurView>
            </Animated.View>

            {/* Gratitude Section */}
            <Animated.View style={sectionsAnimatedStyle}>
              <BlurView intensity={20} style={styles.section}>
                <Text style={[styles.sectionTitle, { color: currentTheme.colors.text }]}>
                  💝 What are you grateful for today?
                </Text>
                <TextInput
                  style={[
                    styles.textInput,
                    {
                      backgroundColor: currentTheme.colors.primary + '20',
                      color: currentTheme.colors.text,
                      borderColor: themeColor + '40',
                    }
                  ]}
                  placeholder="Optional: Share your gratitude..."
                  placeholderTextColor={currentTheme.colors.text + '60'}
                  value={gratitude}
                  onChangeText={setGratitude}
                  multiline
                  numberOfLines={2}
                  maxLength={150}
                />
              </BlurView>
            </Animated.View>

            {/* Feeling Section */}
            <Animated.View style={sectionsAnimatedStyle}>
              <BlurView intensity={20} style={styles.section}>
                <Text style={[styles.sectionTitle, { color: currentTheme.colors.text }]}>
                  💭 How are you feeling spiritually?
                </Text>
                <TextInput
                  style={[
                    styles.textInput,
                    {
                      backgroundColor: currentTheme.colors.primary + '20',
                      color: currentTheme.colors.text,
                      borderColor: themeColor + '40',
                    }
                  ]}
                  placeholder="Optional: Describe your spiritual state..."
                  placeholderTextColor={currentTheme.colors.text + '60'}
                  value={feeling}
                  onChangeText={setFeeling}
                  multiline
                  numberOfLines={2}
                  maxLength={150}
                />
              </BlurView>
            </Animated.View>

            {/* Progress Bar */}
            <Animated.View style={sectionsAnimatedStyle}>
              <View style={[styles.progressContainer, { backgroundColor: currentTheme.colors.text + '20' }]}>
                <Animated.View 
                  style={[
                    styles.progressBar, 
                    { backgroundColor: themeColor },
                    progressAnimatedStyle
                  ]} 
                />
              </View>
            </Animated.View>

            {/* Privacy Notice */}
            <Animated.View style={sectionsAnimatedStyle}>
              <BlurView intensity={20} style={styles.privacySection}>
                <Ionicons name="lock-closed" size={20} color={currentTheme.colors.accent} />
                <Text style={[styles.privacyText, { color: currentTheme.colors.text }]}>
                  Your reflections are completely private and only visible to you. 
                  This is your sacred space with God.
                </Text>
              </BlurView>
            </Animated.View>

            {/* Save Button */}
            <Animated.View style={buttonAnimatedStyle}>
              <TouchableOpacity
                style={[
                  styles.saveButton,
                  {
                    backgroundColor: themeColor,
                    opacity: reflection.trim() ? 1 : 0.5,
                  }
                ]}
                onPress={handleSavePress}
                disabled={!reflection.trim() || isSaving}
                activeOpacity={0.8}
              >
                <Ionicons 
                  name={isSaving ? "hourglass" : "heart"} 
                  size={20} 
                  color={currentTheme.colors.background} 
                />
                <Text style={[styles.saveButtonText, { color: currentTheme.colors.background }]}>
                  {isSaving ? 'Saving...' : existingReflection ? 'Update Reflection' : 'Save Reflection'}
                </Text>
              </TouchableOpacity>
            </Animated.View>
          </ScrollView>
        </LinearGradient>
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradientContainer: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingTop: 60,
    alignItems: 'center',
    overflow: 'hidden',
  },
  closeButton: {
    position: 'absolute',
    top: 60,
    right: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerContent: {
    alignItems: 'center',
  },
  themeIndicator: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    marginBottom: 12,
  },
  themeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#000',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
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
  versePreview: {
    fontSize: 16,
    fontStyle: 'italic',
    textAlign: 'center',
    lineHeight: 24,
    opacity: 0.9,
  },
  promptHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  shuffleButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  prompt: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 16,
    textAlign: 'center',
  },
  textInput: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    textAlignVertical: 'top',
    minHeight: 80,
  },
  charCount: {
    fontSize: 12,
    textAlign: 'right',
    marginTop: 4,
    opacity: 0.7,
  },
  privacySection: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 16,
    padding: 16,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  privacyText: {
    fontSize: 14,
    marginLeft: 12,
    flex: 1,
    lineHeight: 20,
    opacity: 0.8,
  },
  saveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    margin: 16,
    marginBottom: 40,
    padding: 18,
    borderRadius: 16,
    boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.3)',
    elevation: 8,
  },
  saveButtonText: {
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 12,
  },
  progressContainer: {
    height: 4,
    borderRadius: 2,
    overflow: 'hidden',
    margin: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  progressBar: {
    height: '100%',
    borderRadius: 2,
    width: '30%', // This will be animated
  },
});