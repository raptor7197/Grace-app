import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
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

function SettingsContent() {
  const { currentTheme, allThemes } = useTheme();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  
  const userSettings = useQuery(api.themes.getUserSettings, { userId: USER_ID });
  const updateUserTheme = useMutation(api.themes.updateUserTheme);

  if (!currentTheme || !userSettings) {
    return <View style={styles.loading} />;
  }

  const handleHapticFeedback = () => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  const handleThemeChange = async (themeName: string) => {
    try {
      handleHapticFeedback();
      await updateUserTheme({ userId: USER_ID, themeName });
    } catch (error) {
      console.error("Failed to update theme:", error);
      Alert.alert("Error", "Failed to update theme. Please try again.");
    }
  };

  const settingSections = [
    {
      title: "Spiritual Themes",
      items: [
        {
          type: "themes" as const,
          title: "Choose Your Sacred Space",
          description: "Select a theme that speaks to your soul",
        },
      ],
    },
    {
      title: "Notifications",
      items: [
        {
          type: "toggle" as const,
          title: "Daily Verses",
          description: "Receive morning and evening scripture",
          value: notificationsEnabled,
          onToggle: setNotificationsEnabled,
          icon: "notifications-outline",
        },
        {
          type: "setting" as const,
          title: "Morning Prayer Time",
          description: "7:00 AM",
          icon: "sunny-outline",
          onPress: () => Alert.alert("Coming Soon", "Time customization will be available soon"),
        },
        {
          type: "setting" as const,
          title: "Evening Reflection Time",
          description: "9:00 PM",
          icon: "moon-outline",
          onPress: () => Alert.alert("Coming Soon", "Time customization will be available soon"),
        },
      ],
    },
    {
      title: "Audio & Media",
      items: [
        {
          type: "setting" as const,
          title: "Scripture Images",
          description: "Beautiful backgrounds for daily verses",
          icon: "image-outline",
          onPress: () => Alert.alert("Images", "Enjoy beautiful scripture-related backgrounds!"),
        },
        {
          type: "setting" as const,
          title: "Sleep Audio Library",
          description: "Peaceful bedtime prayers and psalms",
          icon: "bed-outline",
          onPress: () => Alert.alert("Sleep Aid", "Access calming audio for peaceful rest"),
        },
      ],
    },
    {
      title: "Community",
      items: [
        {
          type: "setting" as const,
          title: "Share Reflections",
          description: "Allow others to see your comments",
          icon: "people-outline",
          onPress: () => Alert.alert("Privacy", "Privacy settings coming soon"),
        },
        {
          type: "setting" as const,
          title: "Prayer Notifications",
          description: "Get notified when someone prays for you",
          icon: "heart-outline",
          onPress: () => Alert.alert("Coming Soon", "Prayer notifications will be available soon"),
        },
      ],
    },
    {
      title: "About",
      items: [
        {
          type: "setting" as const,
          title: "About GraceDaily",
          description: "Learn more about our mission",
          icon: "information-circle-outline",
          onPress: () => Alert.alert("GraceDaily", "Bringing daily scripture and peace to Catholics worldwide."),
        },
        {
          type: "setting" as const,
          title: "Support",
          description: "Get help or send feedback",
          icon: "help-circle-outline",
          onPress: () => Alert.alert("Support", "Contact us at support@gracedaily.app"),
        },
      ],
    },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <LinearGradient
        colors={[
          currentTheme.colors.background,
          currentTheme.colors.primary + '30',
          currentTheme.colors.secondary + '50',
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
              <Ionicons name="settings" size={32} color={currentTheme.colors.accent} />
              <Text style={[styles.title, { color: currentTheme.colors.text }]}>
                Sacred Settings
              </Text>
              <Text style={[styles.subtitle, { color: currentTheme.colors.text }]}>
                Customize your spiritual journey
              </Text>
            </View>

            {/* Settings Sections */}
            {settingSections.map((section, sectionIndex) => (
              <BlurView key={sectionIndex} intensity={20} style={styles.section}>
                <Text style={[styles.sectionTitle, { color: currentTheme.colors.text }]}>
                  {section.title}
                </Text>
                
                {section.items.map((item, itemIndex) => {
                  if (item.type === "themes") {
                    return (
                      <View key={itemIndex} style={styles.themesContainer}>
                        <Text style={[styles.themesTitle, { color: currentTheme.colors.text }]}>
                          {item.title}
                        </Text>
                        <Text style={[styles.themesDescription, { color: currentTheme.colors.text }]}>
                          {item.description}
                        </Text>
                        
                        <View style={styles.themeGrid}>
                          {allThemes.map((theme) => (
                            <TouchableOpacity
                              key={theme.name}
                              style={[
                                styles.themeCard,
                                {
                                  backgroundColor: theme.colors.background,
                                  borderColor: currentTheme.name === theme.name
                                    ? currentTheme.colors.accent
                                    : 'transparent',
                                  borderWidth: 2,
                                }
                              ]}
                              onPress={() => handleThemeChange(theme.name)}
                            >
                              <LinearGradient
                                colors={[theme.colors.primary, theme.colors.secondary]}
                                style={styles.themePreview}
                              >
                                {theme.name === 'stainedGlass' && (
                                  <Ionicons name="color-palette" size={16} color="#FFD700" style={styles.themeIcon} />
                                )}
                                {theme.name === 'nature' && (
                                  <Ionicons name="leaf" size={16} color="#DAA520" style={styles.themeIcon} />
                                )}
                                {theme.name === 'cathedral' && (
                                  <Ionicons name="business" size={16} color="#FFD700" style={styles.themeIcon} />
                                )}
                                {theme.name === 'heavenly' && (
                                  <Ionicons name="cloud" size={16} color="#FFD700" style={styles.themeIcon} />
                                )}
                              </LinearGradient>
                              <Text style={[styles.themeName, { color: theme.colors.text }]} numberOfLines={1}>
                                {theme.displayName}
                              </Text>
                              {currentTheme.name === theme.name && (
                                <Ionicons
                                  name="checkmark-circle"
                                  size={20}
                                  color={currentTheme.colors.accent}
                                  style={styles.selectedIcon}
                                />
                              )}
                            </TouchableOpacity>
                          ))}
                        </View>
                      </View>
                    );
                  }

                  if (item.type === "toggle") {
                    return (
                      <View key={itemIndex} style={styles.settingItem}>
                        <View style={styles.settingInfo}>
                          <Ionicons name={item.icon as any} size={24} color={currentTheme.colors.accent} />
                          <View style={styles.settingText}>
                            <Text style={[styles.settingTitle, { color: currentTheme.colors.text }]}>
                              {item.title}
                            </Text>
                            <Text style={[styles.settingDescription, { color: currentTheme.colors.text }]}>
                              {item.description}
                            </Text>
                          </View>
                        </View>
                        <Switch
                          value={item.value}
                          onValueChange={(value) => {
                            handleHapticFeedback();
                            item.onToggle(value);
                          }}
                          trackColor={{
                            false: currentTheme.colors.primary + '40',
                            true: currentTheme.colors.accent + '60',
                          }}
                          thumbColor={item.value ? currentTheme.colors.accent : currentTheme.colors.text}
                        />
                      </View>
                    );
                  }

                  return (
                    <TouchableOpacity
                      key={itemIndex}
                      style={[
                        styles.settingItem,
                        item.type === "premium" && { backgroundColor: currentTheme.colors.accent + '10' }
                      ]}
                      onPress={() => {
                        handleHapticFeedback();
                        item.onPress?.();
                      }}
                    >
                      <View style={styles.settingInfo}>
                        <Ionicons
                          name={item.icon as any}
                          size={24}
                          color={item.type === "premium" ? currentTheme.colors.accent : currentTheme.colors.accent}
                        />
                        <View style={styles.settingText}>
                          <Text style={[
                            styles.settingTitle,
                            {
                              color: item.type === "premium"
                                ? currentTheme.colors.accent
                                : currentTheme.colors.text
                            }
                          ]}>
                            {item.title}
                            {item.type === "premium" && (
                              <Ionicons name="diamond" size={16} color={currentTheme.colors.accent} />
                            )}
                          </Text>
                          <Text style={[styles.settingDescription, { color: currentTheme.colors.text }]}>
                            {item.description}
                          </Text>
                        </View>
                      </View>
                      <Ionicons name="chevron-forward" size={20} color={currentTheme.colors.text} />
                    </TouchableOpacity>
                  );
                })}
              </BlurView>
            ))}
          </ScrollView>
        </LinearGradient>
      </LinearGradient>
    </SafeAreaView>
  );
}

export default function Settings() {
  return (
    <ThemeProvider userId={USER_ID}>
      <SettingsContent />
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
  },
  themesContainer: {
    alignItems: 'center',
  },
  themesTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
    textAlign: 'center',
  },
  themesDescription: {
    fontSize: 14,
    opacity: 0.8,
    textAlign: 'center',
    marginBottom: 20,
  },
  themeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 12,
  },
  themeCard: {
    width: 120,
    borderRadius: 12,
    overflow: 'hidden',
    alignItems: 'center',
    padding: 8,
  },
  themePreview: {
    width: '100%',
    height: 60,
    borderRadius: 8,
    marginBottom: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  themeIcon: {
    position: 'absolute',
  },
  premiumIcon: {
    position: 'absolute',
    top: 4,
    right: 4,
  },
  themeName: {
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
  },
  selectedIcon: {
    position: 'absolute',
    top: 4,
    left: 4,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 4,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingText: {
    marginLeft: 16,
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 2,
  },
  settingDescription: {
    fontSize: 14,
    opacity: 0.7,
  },
});