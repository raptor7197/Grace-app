import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const getTodaysVerse = query({
  args: {},
  handler: async (ctx) => {
    const today = new Date().toISOString().split('T')[0];
    const verse = await ctx.db
      .query("verses")
      .withIndex("by_date", (q) => q.eq("date", today))
      .first();
    
    if (!verse) {
      // Return null if no verse found - we'll handle this in the frontend
      return null;
    }
    
    return verse;
  },
});

// Add a mutation to create today's verse if it doesn't exist
export const createTodaysVerse = mutation({
  args: {},
  handler: async (ctx) => {
    const today = new Date().toISOString().split('T')[0];
    const existing = await ctx.db
      .query("verses")
      .withIndex("by_date", (q) => q.eq("date", today))
      .first();
    
    if (existing) {
      return existing;
    }
    
    // Array of beautiful verses with different themes and stunning images
    const verses = [
      {
        text: "Be still and know that I am God.",
        reference: "Psalm 46:10",
        book: "Psalms",
        chapter: 46,
        verse: 10,
        context: "A reminder to find peace in God's presence amidst life's storms.",
        spiritualPrinciple: "In stillness and trust, we discover God's sovereignty and find our peace.",
        verseImageUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80", // Cathedral with golden light
        historicalContext: "This psalm was written during a time of great turmoil in Israel, when the people needed reassurance of God's sovereignty and protection.",
        saintQuote: "In the silence of the heart God speaks. If you face God in prayer and silence, God will speak to you. — Saint Teresa of Calcutta",
        spiritualTheme: "Peace" as const,
      },
      {
        text: "For I know the plans I have for you, declares the Lord, plans for welfare and not for evil, to give you a future and a hope.",
        reference: "Jeremiah 29:11",
        book: "Jeremiah",
        chapter: 29,
        verse: 11,
        context: "God's promise of hope and restoration to His people in times of uncertainty.",
        spiritualPrinciple: "Trust in God's perfect plan, even when the path ahead seems unclear.",
        verseImageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80", // Mountain sunrise
        historicalContext: "Spoken to the Israelites during their exile in Babylon, offering hope during their darkest hour.",
        saintQuote: "Let nothing disturb you. All things pass. God does not change. — Saint Teresa of Avila",
        spiritualTheme: "Hope" as const,
      },
      {
        text: "Come to me, all who labor and are heavy laden, and I will give you rest.",
        reference: "Matthew 11:28",
        book: "Matthew",
        chapter: 11,
        verse: 28,
        context: "Jesus' invitation to find rest and peace in His loving embrace.",
        spiritualPrinciple: "In Christ, we find the rest our souls desperately seek.",
        verseImageUrl: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80", // Peaceful forest path
        historicalContext: "Jesus spoke these words to crowds who were burdened by religious legalism and life's struggles.",
        saintQuote: "You have made us for yourself, O Lord, and our hearts are restless until they rest in you. — Saint Augustine",
        spiritualTheme: "Peace" as const,
      },
      {
        text: "The Lord is my shepherd; I shall not want.",
        reference: "Psalm 23:1",
        book: "Psalms",
        chapter: 23,
        verse: 1,
        context: "A declaration of trust in God's provision and care.",
        spiritualPrinciple: "When God is our shepherd, we lack nothing essential for our spiritual journey.",
        verseImageUrl: "https://images.unsplash.com/photo-1500964757637-c85e8a162699?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80", // Green pastures
        historicalContext: "David, a former shepherd, uses his experience to describe God's tender care for His people.",
        saintQuote: "The Good Shepherd lays down his life for the sheep. — Jesus Christ",
        spiritualTheme: "Faith" as const,
      },
      {
        text: "I can do all things through Christ who strengthens me.",
        reference: "Philippians 4:13",
        book: "Philippians",
        chapter: 4,
        verse: 13,
        context: "Paul's declaration of strength found in Christ during times of need.",
        spiritualPrinciple: "Our strength comes not from ourselves, but from Christ who empowers us.",
        verseImageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80", // Mountain peak with cross
        historicalContext: "Written by Paul while imprisoned, showing that true strength comes from faith, not circumstances.",
        saintQuote: "With God, all things are possible. — Jesus Christ (Matthew 19:26)",
        spiritualTheme: "Faith" as const,
      },
      {
        text: "Cast all your anxiety on him because he cares for you.",
        reference: "1 Peter 5:7",
        book: "1 Peter",
        chapter: 5,
        verse: 7,
        context: "Peter's encouragement to trust God with our worries and fears.",
        spiritualPrinciple: "God invites us to release our burdens because His love for us is perfect.",
        verseImageUrl: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80", // Peaceful lake reflection
        historicalContext: "Peter writes to Christians facing persecution, reminding them of God's caring nature.",
        saintQuote: "Prayer is the place of refuge for every worry. — Saint John Chrysostom",
        spiritualTheme: "Peace" as const,
      },
      {
        text: "For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.",
        reference: "John 3:16",
        book: "John",
        chapter: 3,
        verse: 16,
        context: "The heart of the Gospel - God's sacrificial love for humanity.",
        spiritualPrinciple: "God's love is so great that He gave everything for our salvation.",
        verseImageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80", // Stained glass cross
        historicalContext: "Jesus speaks to Nicodemus about the nature of God's love and the path to eternal life.",
        saintQuote: "God loves each of us as if there were only one of us. — Saint Augustine",
        spiritualTheme: "Hope" as const,
      },
      {
        text: "Blessed are the pure in heart, for they will see God.",
        reference: "Matthew 5:8",
        book: "Matthew",
        chapter: 5,
        verse: 8,
        context: "From the Beatitudes - Jesus teaches about the blessed life.",
        spiritualPrinciple: "Purity of heart opens our eyes to see God in all things.",
        verseImageUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80", // Cathedral interior with light
        historicalContext: "Part of the Sermon on the Mount, where Jesus outlines the character of His followers.",
        saintQuote: "Purity of heart is to will one thing. — Saint Søren Kierkegaard",
        spiritualTheme: "Faith" as const,
      },
    ];
    
    // Select a random verse for today
    const selectedVerse = verses[Math.floor(Math.random() * verses.length)];
    
    const verseId = await ctx.db.insert("verses", {
      ...selectedVerse,
      date: today,
      backgroundImageUrl: selectedVerse.verseImageUrl, // Use same image for background
    });
    
    return await ctx.db.get(verseId);
  },
});

export const getVerseInteractions = query({
  args: { verseId: v.id("verses"), userId: v.string() },
  handler: async (ctx, args) => {
    const interactions = await ctx.db
      .query("userInteractions")
      .withIndex("by_user_and_verse", (q) => 
        q.eq("userId", args.userId).eq("verseId", args.verseId)
      )
      .collect();
    
    return {
      liked: interactions.some(i => i.type === "like"),
      saved: interactions.some(i => i.type === "save"),
      shared: interactions.some(i => i.type === "share"),
    };
  },
});

export const toggleInteraction = mutation({
  args: { 
    verseId: v.id("verses"), 
    userId: v.string(), 
    type: v.union(v.literal("like"), v.literal("save"), v.literal("share"))
  },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query("userInteractions")
      .withIndex("by_user_and_verse", (q) => 
        q.eq("userId", args.userId).eq("verseId", args.verseId)
      )
      .filter((q) => q.eq(q.field("type"), args.type))
      .first();
    
    if (existing) {
      await ctx.db.delete(existing._id);
      return false;
    } else {
      await ctx.db.insert("userInteractions", {
        userId: args.userId,
        verseId: args.verseId,
        type: args.type,
        timestamp: Date.now(),
      });
      return true;
    }
  },
});

export const getVerseComments = query({
  args: { verseId: v.id("verses") },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("comments")
      .withIndex("by_verse", (q) => q.eq("verseId", args.verseId))
      .order("desc")
      .take(20);
  },
});

export const addComment = mutation({
  args: { 
    verseId: v.id("verses"), 
    userId: v.string(), 
    text: v.string(),
    isPrayer: v.boolean()
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("comments", {
      userId: args.userId,
      verseId: args.verseId,
      text: args.text,
      isPrayer: args.isPrayer,
      timestamp: Date.now(),
    });
  },
});

// New: Daily Reflection Functions
export const getTodaysReflection = query({
  args: { userId: v.string() },
  handler: async (ctx, args) => {
    const today = new Date().toISOString().split('T')[0];
    const reflection = await ctx.db
      .query("dailyReflections")
      .withIndex("by_user_and_date", (q) => 
        q.eq("userId", args.userId).eq("date", today)
      )
      .first();
    
    return reflection; // This will return null if no reflection found, which is fine
  },
});

export const saveReflection = mutation({
  args: {
    userId: v.string(),
    verseId: v.id("verses"),
    reflection: v.string(),
    gratitude: v.optional(v.string()),
    feeling: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const today = new Date().toISOString().split('T')[0];
    
    // Check if reflection already exists for today
    const existing = await ctx.db
      .query("dailyReflections")
      .withIndex("by_user_and_date", (q) => 
        q.eq("userId", args.userId).eq("date", today)
      )
      .first();
    
    if (existing) {
      // Update existing reflection
      await ctx.db.patch(existing._id, {
        reflection: args.reflection,
        gratitude: args.gratitude,
        feeling: args.feeling,
        timestamp: Date.now(),
      });
      return existing._id;
    } else {
      // Create new reflection
      const reflectionId = await ctx.db.insert("dailyReflections", {
        userId: args.userId,
        verseId: args.verseId,
        date: today,
        reflection: args.reflection,
        gratitude: args.gratitude,
        feeling: args.feeling,
        timestamp: Date.now(),
      });
      
      // Update spiritual streak
      await updateSpiritualStreak(ctx, args.userId, today);
      
      return reflectionId;
    }
  },
});

// Helper function to update spiritual streak
async function updateSpiritualStreak(ctx: any, userId: string, today: string) {
  const streak = await ctx.db
    .query("spiritualStreaks")
    .withIndex("by_user", (q: any) => q.eq("userId", userId))
    .first();
  
  if (!streak) {
    // Create new streak
    await ctx.db.insert("spiritualStreaks", {
      userId,
      currentStreak: 1,
      longestStreak: 1,
      lastReflectionDate: today,
      totalReflections: 1,
      streakStartDate: today,
    });
  } else {
    const lastDate = new Date(streak.lastReflectionDate);
    const currentDate = new Date(today);
    const daysDiff = Math.floor((currentDate.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24));
    
    let newCurrentStreak = streak.currentStreak;
    let newStreakStartDate = streak.streakStartDate;
    
    if (daysDiff === 1) {
      // Consecutive day
      newCurrentStreak += 1;
    } else if (daysDiff > 1) {
      // Streak broken, start new
      newCurrentStreak = 1;
      newStreakStartDate = today;
    }
    // If daysDiff === 0, it's the same day, don't change streak
    
    await ctx.db.patch(streak._id, {
      currentStreak: newCurrentStreak,
      longestStreak: Math.max(streak.longestStreak, newCurrentStreak),
      lastReflectionDate: today,
      totalReflections: streak.totalReflections + 1,
      streakStartDate: newStreakStartDate,
    });
  }
}

export const getSpiritualStreak = query({
  args: { userId: v.string() },
  handler: async (ctx, args) => {
    const streak = await ctx.db
      .query("spiritualStreaks")
      .withIndex("by_user", (q) => q.eq("userId", args.userId))
      .first();
    
    if (!streak) {
      return {
        currentStreak: 0,
        longestStreak: 0,
        totalReflections: 0,
        streakStartDate: new Date().toISOString().split('T')[0],
      };
    }
    
    return streak;
  },
});

// Migration function to fix existing verses
export const migrateExistingVerses = mutation({
  args: {},
  handler: async (ctx) => {
    const verses = await ctx.db.query("verses").collect();
    
    for (const verse of verses) {
      const updates: any = {};
      
      // Add missing spiritualTheme
      if (!verse.spiritualTheme) {
        // Assign theme based on verse content
        if (verse.text.toLowerCase().includes('peace') || verse.text.toLowerCase().includes('still')) {
          updates.spiritualTheme = "Peace";
        } else if (verse.text.toLowerCase().includes('hope') || verse.text.toLowerCase().includes('future')) {
          updates.spiritualTheme = "Hope";
        } else if (verse.text.toLowerCase().includes('faith') || verse.text.toLowerCase().includes('believe')) {
          updates.spiritualTheme = "Faith";
        } else if (verse.text.toLowerCase().includes('heal') || verse.text.toLowerCase().includes('comfort')) {
          updates.spiritualTheme = "Healing";
        } else if (verse.text.toLowerCase().includes('forgiv')) {
          updates.spiritualTheme = "Forgiveness";
        } else {
          updates.spiritualTheme = "Peace"; // Default
        }
      }
      
      // Add missing verseImageUrl
      if (!verse.verseImageUrl) {
        // Use backgroundImageUrl if available, otherwise use a default
        updates.verseImageUrl = verse.backgroundImageUrl || "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80";
      }
      
      // Update the verse if needed
      if (Object.keys(updates).length > 0) {
        await ctx.db.patch(verse._id, updates);
      }
    }
    
    return `Migrated ${verses.length} verses`;
  },
});