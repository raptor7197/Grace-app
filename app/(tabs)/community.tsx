import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Platform,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import * as Haptics from 'expo-haptics';
import { useQuery, useMutation } from 'convex/react';
import { api } from '@/convex/_generated/api';
import { ThemeProvider, useTheme } from '@/components/ThemeProvider';

const USER_ID = "demo-user-123";

function CommunityContent() {
  const { currentTheme } = useTheme();
  const [newComment, setNewComment] = useState('');
  const [isPrayer, setIsPrayer] = useState(false);
  const [candlesLit, setCandlesLit] = useState(0);
  
  const todaysVerse = useQuery(api.verses.getTodaysVerse);
  const comments = useQuery(
    api.verses.getVerseComments,
    todaysVerse ? { verseId: todaysVerse._id } : "skip"
  );
  
  const addComment = useMutation(api.verses.addComment);

  if (!currentTheme || todaysVerse === undefined || comments === undefined) {
    return <View style={styles.loading} />;
  }

  // If verse is null, show loading
  if (todaysVerse === null || !comments) {
    return <View style={styles.loading} />;
  }

  const handleHapticFeedback = () => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  const handleLightCandle = () => {
    handleHapticFeedback();
    setCandlesLit(prev => prev + 1);
    // Add gentle animation effect here
  };

  const handleSubmitComment = async () => {
    if (!newComment.trim()) return;
    
    try {
      await addComment({
        verseId: todaysVerse._id,
        userId: USER_ID,
        text: newComment.trim(),
        isPrayer,
      });
      
      setNewComment('');
      setIsPrayer(false);
      handleHapticFeedback();
      
      Alert.alert(
        isPrayer ? "Prayer Shared" : "Comment Added",
        isPrayer ? "Your prayer has been shared with the community" : "Thank you for sharing your reflection"
      );
    } catch (error) {
      console.error("Failed to add comment:", error);
      Alert.alert("Error", "Failed to share your message. Please try again.");
    }
  };

  const formatTimestamp = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${Math.floor(diffInHours)}h ago`;
    return date.toLocaleDateString();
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
          <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
            {/* Header */}
            <View style={styles.header}>
              <Ionicons name="people" size={32} color={currentTheme.colors.accent} />
              <Text style={[styles.title, { color: currentTheme.colors.text }]}>
                Community of Faith
              </Text>
              <Text style={[styles.subtitle, { color: currentTheme.colors.text }]}>
                Share prayers and reflections on today's verse
              </Text>
            </View>

            {/* Light a Candle Section */}
            <BlurView intensity={20} style={styles.section}>
              <View style={styles.candleSection}>
                <Text style={[styles.sectionTitle, { color: currentTheme.colors.text }]}>
                  Light a Candle
                </Text>
                <Text style={[styles.candleDescription, { color: currentTheme.colors.text }]}>
                  Light a virtual candle for someone in need of prayer
                </Text>
                
                <View style={styles.candleContainer}>
                  <View style={styles.candleDisplay}>
                    {Array.from({ length: Math.min(candlesLit, 10) }).map((_, index) => (
                      <Ionicons
                        key={index}
                        name="flame"
                        size={20}
                        color={currentTheme.colors.accent}
                        style={[styles.candle, { opacity: 0.8 + (index * 0.02) }]}
                      />
                    ))}
                  </View>
                  
                  <TouchableOpacity
                    style={[styles.lightCandleButton, { backgroundColor: currentTheme.colors.accent }]}
                    onPress={handleLightCandle}
                  >
                    <Ionicons name="flame" size={20} color={currentTheme.colors.background} />
                    <Text style={[styles.lightCandleText, { color: currentTheme.colors.background }]}>
                      Light Candle
                    </Text>
                  </TouchableOpacity>
                  
                  <Text style={[styles.candleCount, { color: currentTheme.colors.accent }]}>
                    {candlesLit} candles lit today
                  </Text>
                </View>
              </View>
            </BlurView>

            {/* Add Comment Section */}
            <BlurView intensity={20} style={styles.section}>
              <Text style={[styles.sectionTitle, { color: currentTheme.colors.text }]}>
                Share Your Heart
              </Text>
              
              <View style={styles.commentInputContainer}>
                <TextInput
                  style={[
                    styles.commentInput,
                    {
                      backgroundColor: currentTheme.colors.primary + '20',
                      color: currentTheme.colors.text,
                      borderColor: currentTheme.colors.accent + '40',
                    }
                  ]}
                  placeholder={isPrayer ? "Share a prayer request..." : "Share your reflection..."}
                  placeholderTextColor={currentTheme.colors.text + '80'}
                  value={newComment}
                  onChangeText={setNewComment}
                  multiline
                  numberOfLines={3}
                />
                
                <View style={styles.commentActions}>
                  <TouchableOpacity
                    style={[
                      styles.prayerToggle,
                      {
                        backgroundColor: isPrayer
                          ? currentTheme.colors.accent + '40'
                          : currentTheme.colors.primary + '20',
                      }
                    ]}
                    onPress={() => {
                      handleHapticFeedback();
                      setIsPrayer(!isPrayer);
                    }}
                  >
                    <Ionicons
                      name={isPrayer ? "heart" : "heart-outline"}
                      size={16}
                      color={currentTheme.colors.accent}
                    />
                    <Text style={[styles.prayerToggleText, { color: currentTheme.colors.text }]}>
                      Prayer Request
                    </Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity
                    style={[
                      styles.submitButton,
                      {
                        backgroundColor: newComment.trim()
                          ? currentTheme.colors.accent
                          : currentTheme.colors.primary + '40',
                      }
                    ]}
                    onPress={handleSubmitComment}
                    disabled={!newComment.trim()}
                  >
                    <Ionicons
                      name="send"
                      size={16}
                      color={currentTheme.colors.background}
                    />
                  </TouchableOpacity>
                </View>
              </View>
            </BlurView>

            {/* Comments List */}
            <BlurView intensity={20} style={styles.section}>
              <Text style={[styles.sectionTitle, { color: currentTheme.colors.text }]}>
                Community Reflections
              </Text>
              
              {comments.length === 0 ? (
                <View style={styles.emptyState}>
                  <Ionicons name="chatbubbles-outline" size={48} color={currentTheme.colors.accent} />
                  <Text style={[styles.emptyStateText, { color: currentTheme.colors.text }]}>
                    Be the first to share a reflection
                  </Text>
                </View>
              ) : (
                comments.map((comment) => (
                  <View
                    key={comment._id}
                    style={[
                      styles.commentItem,
                      {
                        backgroundColor: comment.isPrayer
                          ? currentTheme.colors.accent + '20'
                          : currentTheme.colors.primary + '20',
                      }
                    ]}
                  >
                    <View style={styles.commentHeader}>
                      <View style={styles.commentMeta}>
                        <Ionicons
                          name={comment.isPrayer ? "heart" : "chatbubble"}
                          size={16}
                          color={currentTheme.colors.accent}
                        />
                        <Text style={[styles.commentType, { color: currentTheme.colors.accent }]}>
                          {comment.isPrayer ? "Prayer Request" : "Reflection"}
                        </Text>
                      </View>
                      <Text style={[styles.commentTime, { color: currentTheme.colors.text }]}>
                        {formatTimestamp(comment.timestamp)}
                      </Text>
                    </View>
                    
                    <Text style={[styles.commentText, { color: currentTheme.colors.text }]}>
                      {comment.text}
                    </Text>
                    
                    {comment.isPrayer && (
                      <TouchableOpacity
                        style={styles.prayButton}
                        onPress={() => {
                          handleHapticFeedback();
                          Alert.alert("🙏", "You are praying for this person");
                        }}
                      >
                        <Ionicons name="hands-outline" size={16} color={currentTheme.colors.accent} />
                        <Text style={[styles.prayButtonText, { color: currentTheme.colors.accent }]}>
                          I'm praying for you
                        </Text>
                      </TouchableOpacity>
                    )}
                  </View>
                ))
              )}
            </BlurView>
          </ScrollView>
        </LinearGradient>
      </LinearGradient>
    </SafeAreaView>
  );
}

export default function Community() {
  return (
    <ThemeProvider userId={USER_ID}>
      <CommunityContent />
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
  candleSection: {
    alignItems: 'center',
  },
  candleDescription: {
    fontSize: 14,
    opacity: 0.8,
    textAlign: 'center',
    marginBottom: 20,
  },
  candleContainer: {
    alignItems: 'center',
    gap: 16,
  },
  candleDisplay: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
    minHeight: 40,
    alignItems: 'center',
  },
  candle: {
    marginHorizontal: 2,
  },
  lightCandleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
  },
  lightCandleText: {
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  candleCount: {
    fontSize: 14,
    fontWeight: '500',
  },
  commentInputContainer: {
    gap: 12,
  },
  commentInput: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    textAlignVertical: 'top',
    minHeight: 80,
  },
  commentActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  prayerToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
  },
  prayerToggleText: {
    fontSize: 14,
    marginLeft: 6,
  },
  submitButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyStateText: {
    fontSize: 16,
    marginTop: 16,
    opacity: 0.8,
    textAlign: 'center',
  },
  commentItem: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  commentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  commentMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  commentType: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 6,
  },
  commentTime: {
    fontSize: 12,
    opacity: 0.7,
  },
  commentText: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 8,
  },
  prayButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  prayButtonText: {
    fontSize: 12,
    fontWeight: '500',
    marginLeft: 6,
  },
});