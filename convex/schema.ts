import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  verses: defineTable({
    text: v.string(),
    reference: v.string(), // e.g., "John 3:16"
    book: v.string(),
    chapter: v.number(),
    verse: v.number(),
    date: v.string(), // YYYY-MM-DD format
    context: v.optional(v.string()),
    historicalContext: v.optional(v.string()),
    spiritualPrinciple: v.optional(v.string()),
    saintQuote: v.optional(v.string()),
    backgroundImageUrl: v.optional(v.string()),
    verseImageUrl: v.optional(v.string()), // Make optional temporarily
    audioUrl: v.optional(v.string()),
    spiritualTheme: v.optional(v.union(
      v.literal("Hope"), 
      v.literal("Peace"), 
      v.literal("Forgiveness"), 
      v.literal("Healing"), 
      v.literal("Faith"), 
      v.literal("Grief")
    )), // Make optional temporarily
  }).index("by_date", ["date"]),

  themes: defineTable({
    name: v.string(),
    displayName: v.string(),
    colors: v.object({
      primary: v.string(),
      secondary: v.string(),
      background: v.string(),
      text: v.string(),
      accent: v.string(),
    }),
    backgroundType: v.union(v.literal("cathedral"), v.literal("heavenly"), v.literal("stainedGlass"), v.literal("nature")),
    isPremium: v.boolean(),
  }),

  userInteractions: defineTable({
    userId: v.string(),
    verseId: v.id("verses"),
    type: v.union(v.literal("like"), v.literal("save"), v.literal("share")),
    timestamp: v.number(),
  }).index("by_user_and_verse", ["userId", "verseId"]),

  comments: defineTable({
    userId: v.string(),
    verseId: v.id("verses"),
    text: v.string(),
    timestamp: v.number(),
    isPrayer: v.boolean(),
  }).index("by_verse", ["verseId"]),

  // New: Daily Reflections
  dailyReflections: defineTable({
    userId: v.string(),
    verseId: v.id("verses"),
    date: v.string(), // YYYY-MM-DD format
    reflection: v.string(),
    gratitude: v.optional(v.string()),
    feeling: v.optional(v.string()),
    timestamp: v.number(),
  }).index("by_user_and_date", ["userId", "date"])
    .index("by_user_and_verse", ["userId", "verseId"]),

  // New: Spiritual Streaks
  spiritualStreaks: defineTable({
    userId: v.string(),
    currentStreak: v.number(),
    longestStreak: v.number(),
    lastReflectionDate: v.string(), // YYYY-MM-DD format
    totalReflections: v.number(),
    streakStartDate: v.string(),
  }).index("by_user", ["userId"]),

  sleepAudio: defineTable({
    title: v.string(),
    category: v.union(v.literal("psalms"), v.literal("jesus"), v.literal("prayers")),
    audioUrl: v.string(),
    duration: v.number(), // in minutes
    description: v.string(),
  }),

  userSettings: defineTable({
    userId: v.string(),
    currentTheme: v.string(),
    notificationsEnabled: v.boolean(),
    morningNotificationTime: v.optional(v.string()),
    eveningNotificationTime: v.optional(v.string()),
    isPremium: v.boolean(),
  }).index("by_user", ["userId"]),
});