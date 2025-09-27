import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  Alert,
  Share,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useQuery, useMutation } from 'convex/react';
import { api } from '@/convex/_generated/api';
import { ThemeProvider } from '@/components/ThemeProvider';
import { VerseCard } from '@/components/VerseCard';
import { MusicPlayer } from '@/components/MusicPlayer';
import { SpiritualStreak } from '@/components/SpiritualStreak';
import { ReflectionModal } from '@/components/ReflectionModal';
import { router } from 'expo-router';

// For demo purposes, using a static user ID
const USER_ID = "demo-user-123";

function HomeContent() {
  const [showMusicPlayer, setShowMusicPlayer] = useState(false);
  const [showReflectionModal, setShowReflectionModal] = useState(false);
  
  const todaysVerse = useQuery(api.verses.getTodaysVerse);
  const createTodaysVerse = useMutation(api.verses.createTodaysVerse);
  const migrateVerses = useMutation(api.verses.migrateExistingVerses);
  const interactions = useQuery(
    api.verses.getVerseInteractions,
    todaysVerse ? { verseId: todaysVerse._id, userId: USER_ID } : "skip"
  );
  const todaysReflection = useQuery(api.verses.getTodaysReflection, { userId: USER_ID });
  
  const toggleInteraction = useMutation(api.verses.toggleInteraction);

  // Create today's verse if it doesn't exist and migrate existing verses
  useEffect(() => {
    const initializeData = async () => {
      try {
        // First migrate any existing verses
        await migrateVerses();
        
        // Then create today's verse if needed
        if (todaysVerse === null) {
          await createTodaysVerse();
        }
      } catch (error) {
        console.error("Failed to initialize data:", error);
      }
    };
    
    if (todaysVerse !== undefined) {
      initializeData();
    }
  }, [todaysVerse, createTodaysVerse, migrateVerses]);

  if (todaysVerse === undefined || !interactions) {
    return <View style={styles.loading} />;
  }

  // If verse is null, show loading while we create it
  if (todaysVerse === null) {
    return <View style={styles.loading} />;
  }

  const handleLike = async () => {
    try {
      await toggleInteraction({
        verseId: todaysVerse._id,
        userId: USER_ID,
        type: "like"
      });
    } catch (error) {
      console.error("Failed to toggle like:", error);
    }
  };

  const handleSave = async () => {
    try {
      await toggleInteraction({
        verseId: todaysVerse._id,
        userId: USER_ID,
        type: "save"
      });
    } catch (error) {
      console.error("Failed to toggle save:", error);
    }
  };

  const handleShare = async () => {
    try {
      await toggleInteraction({
        verseId: todaysVerse._id,
        userId: USER_ID,
        type: "share"
      });
      
      const shareContent = `"${todaysVerse.text}" — ${todaysVerse.reference}\n\nShared from GraceDaily Catholic Verses`;
      
      if (Platform.OS === 'web') {
        if (navigator.share) {
          await navigator.share({
            title: 'Daily Scripture',
            text: shareContent,
          });
        } else {
          // Fallback for web browsers without native share
          await navigator.clipboard.writeText(shareContent);
          Alert.alert('Copied!', 'Verse copied to clipboard');
        }
      } else {
        await Share.share({
          message: shareContent,
          title: 'Daily Scripture',
        });
      }
    } catch (error) {
      console.error("Failed to share:", error);
    }
  };

  const handleLearnMore = () => {
    router.push({
      pathname: '/verse-details',
      params: { verseId: todaysVerse._id }
    });
  };

  const handleListen = () => {
    setShowMusicPlayer(!showMusicPlayer);
  };

  const handleReflectionPress = () => {
    setShowReflectionModal(true);
  };

  const hasReflectedToday = todaysReflection !== null && todaysReflection !== undefined;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Spiritual Streak */}
      <SpiritualStreak
        userId={USER_ID}
        onReflectionPress={handleReflectionPress}
        hasReflectedToday={hasReflectedToday}
      />

      {/* Main Verse Card */}
      <VerseCard
        verse={todaysVerse}
        interactions={interactions}
        onLike={handleLike}
        onSave={handleSave}
        onShare={handleShare}
        onLearnMore={handleLearnMore}
        onListen={handleListen}
      />
      
      {/* Music Player */}
      <MusicPlayer
        isVisible={showMusicPlayer}
        currentTrack={{
          title: "Sacred Meditation",
          artist: "Gregorian Chant"
        }}
      />

      {/* Reflection Modal */}
      <ReflectionModal
        isVisible={showReflectionModal}
        onClose={() => setShowReflectionModal(false)}
        verseId={todaysVerse._id}
        userId={USER_ID}
        verseText={todaysVerse.text}
        spiritualTheme={todaysVerse.spiritualTheme}
      />
    </SafeAreaView>
  );
}

export default function Home() {
  return (
    <ThemeProvider userId={USER_ID}>
      <HomeContent />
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
});