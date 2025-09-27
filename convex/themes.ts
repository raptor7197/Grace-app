import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

// Default themes data - All themes are now free with enhanced spiritual aesthetics
const DEFAULT_THEMES = [
  {
    name: "cathedral",
    displayName: "Cathedral Mode",
    colors: {
      primary: "#D4AF37", // Rich gold
      secondary: "#1A1A2E", // Deep blue-black
      background: "#0F0F23", // Very dark blue
      text: "#F5F5DC", // Warm beige
      accent: "#FFD700", // Bright gold
    },
    backgroundType: "cathedral" as const,
    isPremium: false,
  },
  {
    name: "heavenly",
    displayName: "Heavenly Light",
    colors: {
      primary: "#87CEEB", // Sky blue
      secondary: "#E6E6FA", // Lavender
      background: "#F8F8FF", // Ghost white
      text: "#2F4F4F", // Dark slate gray
      accent: "#FFD700", // Gold accent
    },
    backgroundType: "heavenly" as const,
    isPremium: false,
  },
  {
    name: "stainedGlass",
    displayName: "Stained Glass",
    colors: {
      primary: "#8B0000", // Dark red
      secondary: "#4169E1", // Royal blue
      background: "#191970", // Midnight blue
      text: "#F5F5DC", // Beige
      accent: "#FFD700", // Gold
    },
    backgroundType: "stainedGlass" as const,
    isPremium: false,
  },
  {
    name: "nature",
    displayName: "Nature Divine",
    colors: {
      primary: "#228B22", // Forest green
      secondary: "#8FBC8F", // Dark sea green
      background: "#F0FFF0", // Honeydew
      text: "#2F4F4F", // Dark slate gray
      accent: "#DAA520", // Goldenrod
    },
    backgroundType: "nature" as const,
    isPremium: false,
  },
];

export const getAllThemes = query({
  args: {},
  handler: async (ctx) => {
    const themes = await ctx.db.query("themes").collect();
    
    if (themes.length === 0) {
      // Return default themes if none exist in database
      return DEFAULT_THEMES;
    }
    
    return themes;
  },
});

export const initializeThemes = mutation({
  args: {},
  handler: async (ctx) => {
    const existingThemes = await ctx.db.query("themes").collect();
    
    if (existingThemes.length === 0) {
      // Insert default themes
      for (const theme of DEFAULT_THEMES) {
        await ctx.db.insert("themes", theme);
      }
      return DEFAULT_THEMES;
    }
    
    return existingThemes;
  },
});

export const getUserSettings = query({
  args: { userId: v.string() },
  handler: async (ctx, args) => {
    const settings = await ctx.db
      .query("userSettings")
      .withIndex("by_user", (q) => q.eq("userId", args.userId))
      .first();
    
    if (!settings) {
      // Return default settings
      return {
        userId: args.userId,
        currentTheme: "cathedral",
        notificationsEnabled: true,
        morningNotificationTime: "07:00",
        eveningNotificationTime: "21:00",
        isPremium: false,
      };
    }
    
    return settings;
  },
});

export const updateUserTheme = mutation({
  args: { userId: v.string(), themeName: v.string() },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query("userSettings")
      .withIndex("by_user", (q) => q.eq("userId", args.userId))
      .first();
    
    if (existing) {
      await ctx.db.patch(existing._id, { currentTheme: args.themeName });
    } else {
      await ctx.db.insert("userSettings", {
        userId: args.userId,
        currentTheme: args.themeName,
        notificationsEnabled: true,
        isPremium: false,
      });
    }
  },
});