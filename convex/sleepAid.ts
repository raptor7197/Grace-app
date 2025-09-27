import { query } from "./_generated/server";
import { v } from "convex/values";

export const getSleepAudio = query({
  args: {},
  handler: async (ctx) => {
    const audio = await ctx.db.query("sleepAudio").collect();
    
    if (audio.length === 0) {
      // Return example sleep audio content
      return [
        {
          _id: "psalm1" as any,
          title: "Psalm 23 - The Lord is My Shepherd",
          category: "psalms" as const,
          audioUrl: "", // Would be populated with actual audio URLs
          duration: 15,
          description: "Find peace in the comforting words of the shepherd psalm",
          _creationTime: Date.now(),
        },
        {
          _id: "jesus1" as any,
          title: "Words of Jesus - Peace I Leave With You",
          category: "jesus" as const,
          audioUrl: "",
          duration: 20,
          description: "Rest in the peaceful promises of Christ",
          _creationTime: Date.now(),
        },
        {
          _id: "prayer1" as any,
          title: "Evening Prayer - Guardian Angel",
          category: "prayers" as const,
          audioUrl: "",
          duration: 10,
          description: "Traditional bedtime prayer for protection and peace",
          _creationTime: Date.now(),
        },
      ];
    }
    
    return audio;
  },
});

export const getSleepAudioByCategory = query({
  args: { category: v.union(v.literal("psalms"), v.literal("jesus"), v.literal("prayers")) },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("sleepAudio")
      .filter((q) => q.eq(q.field("category"), args.category))
      .collect();
  },
});