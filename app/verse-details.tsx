import React from 'react';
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
import { useLocalSearchParams, router } from 'expo-router';
import { useQuery } from 'convex/react';
import { api } from '@/convex/_generated/api';
import { ThemeProvider, useTheme } from '@/components/ThemeProvider';

const USER_ID = "demo-user-123";

function VerseDetailsContent() {
  const { currentTheme } = useTheme();
  const params = useLocalSearchParams();
  
  const todaysVerse = useQuery(api.verses.getTodaysVerse);

  if (!currentTheme || todaysVerse === undefined) {
    return <View style={styles.loading} />;
  }

  // If verse is null, show loading
  if (todaysVerse === null) {
    return <View style={styles.loading} />;
  }

  const handleHapticFeedback = () => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  const handleBack = () => {
    handleHapticFeedback();
    router.back();
  };

  // Enhanced verse details for demonstration
  const verseDetails = {
    ...todaysVerse,
    historicalContext: todaysVerse.historicalContext || "This psalm was written during a time of great turmoil in Israel, when the people needed reassurance of God's sovereignty and protection. The psalmist calls the faithful to find peace in God's presence, even when the world around them seems chaotic.",
    spiritualPrinciple: todaysVerse.spiritualPrinciple || "In our busy, noisy world, this verse reminds us of the importance of stillness and contemplation. True knowledge of God comes not through constant activity, but through quiet moments of prayer and reflection where we can hear His voice.",
    saintQuote: todaysVerse.saintQuote || "\"In the silence of the heart God speaks. If you face God in prayer and silence, God will speak to you.\" — Saint Teresa of Calcutta",
    practicalApplication: "Today, set aside 10 minutes for silent prayer. Find a quiet space, close your eyes, and simply rest in God's presence. Don't worry about saying the right words—just be still and know that He is God.",
    relatedVerses: [
      { text: "Come to me, all you who are weary and burdened, and I will give you rest.", reference: "Matthew 11:28" },
      { text: "The Lord will fight for you; you need only to be still.", reference: "Exodus 14:14" },
      { text: "In quietness and trust is your strength.", reference: "Isaiah 30:15" },
    ]
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <LinearGradient
        colors={[
          currentTheme.colors.background,
          currentTheme.colors.primary + '40',
          currentTheme.colors.secondary + '60',
        ]}
        style={styles.backgroundGradient}
      >
        <LinearGradient
          colors={[
            currentTheme.colors.background + '80',
            currentTheme.colors.background + 'CC',
          ]}
          style={styles.gradient}
        >
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity
              style={[styles.backButton, { backgroundColor: currentTheme.colors.primary + '40' }]}
              onPress={handleBack}
            >
              <Ionicons name="arrow-back" size={24} color={currentTheme.colors.text} />
            </TouchableOpacity>
            <Text style={[styles.headerTitle, { color: currentTheme.colors.text }]}>
              The Scribe's Wisdom
            </Text>
            <View style={styles.placeholder} />
          </View>

          <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
            {/* Main Verse */}
            <BlurView intensity={20} style={styles.section}>
              <View style={styles.verseContainer}>
                <Ionicons name="book" size={32} color={currentTheme.colors.accent} />
                <Text style={[styles.verseText, { color: currentTheme.colors.text }]}>
                  "{verseDetails.text}"
                </Text>
                <Text style={[styles.reference, { color: currentTheme.colors.accent }]}>
                  — {verseDetails.reference}
                </Text>
              </View>
            </BlurView>

            {/* Historical Context */}
            <BlurView intensity={20} style={styles.section}>
              <View style={styles.contentSection}>
                <View style={styles.sectionHeader}>
                  <Ionicons name="library" size={24} color={currentTheme.colors.accent} />
                  <Text style={[styles.sectionTitle, { color: currentTheme.colors.text }]}>
                    Historical Context
                  </Text>
                </View>
                <Text style={[styles.contentText, { color: currentTheme.colors.text }]}>
                  {verseDetails.historicalContext}
                </Text>
              </View>
            </BlurView>

            {/* Spiritual Principle */}
            <BlurView intensity={20} style={styles.section}>
              <View style={styles.contentSection}>
                <View style={styles.sectionHeader}>
                  <Ionicons name="heart" size={24} color={currentTheme.colors.accent} />
                  <Text style={[styles.sectionTitle, { color: currentTheme.colors.text }]}>
                    Spiritual Principle
                  </Text>
                </View>
                <Text style={[styles.contentText, { color: currentTheme.colors.text }]}>
                  {verseDetails.spiritualPrinciple}
                </Text>
              </View>
            </BlurView>

            {/* Saint Quote */}
            <BlurView intensity={20} style={styles.section}>
              <View style={styles.contentSection}>
                <View style={styles.sectionHeader}>
                  <Ionicons name="star" size={24} color={currentTheme.colors.accent} />
                  <Text style={[styles.sectionTitle, { color: currentTheme.colors.text }]}>
                    Wisdom from the Saints
                  </Text>
                </View>
                <Text style={[styles.quoteText, { color: currentTheme.colors.text }]}>
                  {verseDetails.saintQuote}
                </Text>
              </View>
            </BlurView>

            {/* Practical Application */}
            <BlurView intensity={20} style={styles.section}>
              <View style={styles.contentSection}>
                <View style={styles.sectionHeader}>
                  <Ionicons name="bulb" size={24} color={currentTheme.colors.accent} />
                  <Text style={[styles.sectionTitle, { color: currentTheme.colors.text }]}>
                    Today's Practice
                  </Text>
                </View>
                <Text style={[styles.contentText, { color: currentTheme.colors.text }]}>
                  {verseDetails.practicalApplication}
                </Text>
              </View>
            </BlurView>

            {/* Related Verses */}
            <BlurView intensity={20} style={styles.section}>
              <View style={styles.contentSection}>
                <View style={styles.sectionHeader}>
                  <Ionicons name="link" size={24} color={currentTheme.colors.accent} />
                  <Text style={[styles.sectionTitle, { color: currentTheme.colors.text }]}>
                    Related Scripture
                  </Text>
                </View>
                {verseDetails.relatedVerses.map((verse, index) => (
                  <View key={index} style={styles.relatedVerse}>
                    <Text style={[styles.relatedVerseText, { color: currentTheme.colors.text }]}>
                      "{verse.text}"
                    </Text>
                    <Text style={[styles.relatedVerseRef, { color: currentTheme.colors.accent }]}>
                      — {verse.reference}
                    </Text>
                  </View>
                ))}
              </View>
            </BlurView>

            {/* Action Buttons */}
            <View style={styles.actionButtons}>
              <TouchableOpacity
                style={[styles.actionButton, { backgroundColor: currentTheme.colors.accent }]}
                onPress={() => {
                  handleHapticFeedback();
                  // Open full chapter
                }}
              >
                <Ionicons name="book-outline" size={20} color={currentTheme.colors.background} />
                <Text style={[styles.actionButtonText, { color: currentTheme.colors.background }]}>
                  Read Full Chapter
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[styles.actionButton, { backgroundColor: currentTheme.colors.primary }]}
                onPress={() => {
                  handleHapticFeedback();
                  // Start meditation
                }}
              >
                <Ionicons name="leaf-outline" size={20} color={currentTheme.colors.text} />
                <Text style={[styles.actionButtonText, { color: currentTheme.colors.text }]}>
                  Guided Meditation
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </LinearGradient>
      </LinearGradient>
    </SafeAreaView>
  );
}

export default function VerseDetails() {
  return (
    <ThemeProvider userId={USER_ID}>
      <VerseDetailsContent />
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
  },
  placeholder: {
    width: 44,
  },
  scrollView: {
    flex: 1,
  },
  section: {
    margin: 16,
    borderRadius: 16,
    overflow: 'hidden',
  },
  verseContainer: {
    alignItems: 'center',
    padding: 24,
  },
  verseText: {
    fontSize: 22,
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
    textAlign: 'center',
    lineHeight: 32,
    marginVertical: 16,
    fontStyle: 'italic',
  },
  reference: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
  contentSection: {
    padding: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 12,
  },
  contentText: {
    fontSize: 16,
    lineHeight: 24,
    opacity: 0.9,
  },
  quoteText: {
    fontSize: 16,
    lineHeight: 24,
    fontStyle: 'italic',
    opacity: 0.9,
    textAlign: 'center',
  },
  relatedVerse: {
    marginBottom: 16,
    paddingLeft: 16,
    borderLeftWidth: 3,
    borderLeftColor: '#D4AF37',
  },
  relatedVerseText: {
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 4,
    fontStyle: 'italic',
  },
  relatedVerseRef: {
    fontSize: 14,
    fontWeight: '500',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 16,
    paddingBottom: 32,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.25)',
    elevation: 5,
  },
  actionButtonText: {
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
});